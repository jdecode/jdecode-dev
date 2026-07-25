/**
 * Functional test for the jd-theme contract.
 *
 *   node scripts/test-theme.mjs
 *
 * Screenshots can prove a page *looks* right in a given colour scheme, but not that the
 * behaviour around it works. This covers what they can't:
 *
 *   1. no stored preference  → follow the device
 *   2. toggle                → overrides the device and persists the choice
 *   3. reload                → the override survives
 *   4. second tab            → picks up the override immediately
 *   5. toggle in tab B       → tab A updates live (cross-tab sync via the storage event)
 *   6. clearing the key      → back to following the device
 *   7. live OS change        → followed only while no override is stored
 *
 * Runs over real HTTP, because localStorage and storage events need a proper origin —
 * under file:// Chromium treats each document as opaque and no storage event crosses tabs.
 */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');

const PAGES = [
  'profile',
  'blueprint',
  'field-survey',
  'engineering-atlas',
  'agency',
  'creative-v2',
  'creative-v3',
  'creative-rpg',
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.css': 'text/css',
  '.js': 'text/javascript',
};

const server = createServer(async (req, res) => {
  try {
    const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = path.join(PUBLIC, rel);
    if (!file.startsWith(PUBLIC)) {
      res.writeHead(403).end();
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end('not found');
  }
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
let pass = 0;
const failures = [];

function check(cond, label) {
  if (cond) {
    pass++;
  } else {
    failures.push(label);
    console.log(`    FAIL  ${label}`);
  }
}

const theme = (p) => p.evaluate(() => document.documentElement.getAttribute('data-theme'));
const key = (p) => p.evaluate(() => localStorage.getItem('jd-theme'));

for (const name of PAGES) {
  console.log(`\n${name}`);
  const url = `${base}/resume/${name}.html`;

  // ---- 1. device default, both directions, with nothing stored ----
  for (const os of ['dark', 'light']) {
    const ctx = await browser.newContext({ colorScheme: os });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'domcontentloaded' });
    check((await theme(p)) === os, `${name}: OS=${os} with no stored pref → data-theme=${os}`);
    check((await key(p)) === null, `${name}: OS=${os} does not write a stored pref`);
    await ctx.close();
  }

  // ---- 2-6. override, persistence, cross-tab sync ----
  const ctx = await browser.newContext({ colorScheme: 'dark' });
  const a = await ctx.newPage();
  await a.goto(url, { waitUntil: 'domcontentloaded' });
  await a.waitForFunction(() => !!document.querySelector('[data-theme-toggle]'), { timeout: 10_000 })
    .catch(() => {});

  const toggle = a.locator('[data-theme-toggle]').first();
  const hasToggle = (await toggle.count()) > 0;
  check(hasToggle, `${name}: has a [data-theme-toggle] button`);
  if (!hasToggle) {
    console.log(`    skipping ${name}'s behavioural checks — no toggle to drive them`);
    await ctx.close();
    continue;
  }

  await toggle.click();
  check((await theme(a)) === 'light', `${name}: toggle from dark → light`);
  check((await key(a)) === 'light', `${name}: toggle persists 'light' to localStorage`);

  await a.reload({ waitUntil: 'domcontentloaded' });
  check((await theme(a)) === 'light', `${name}: override survives a reload`);

  // A second tab in the same context = same origin, same storage.
  const b = await ctx.newPage();
  await b.goto(url, { waitUntil: 'domcontentloaded' });
  check((await theme(b)) === 'light', `${name}: new tab adopts the stored override`);

  // Toggling in B must reach the already-open tab A via the storage event.
  await b.locator('[data-theme-toggle]').first().click();
  check((await theme(b)) === 'dark', `${name}: toggle in tab B → dark`);
  await a
    .waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'dark', {
      timeout: 3000,
    })
    .then(() => check(true, `${name}: tab A syncs live from tab B`))
    .catch(() =>
      check(false, `${name}: tab A syncs live from tab B (still ${theme(a)} after 3s)`),
    );

  // Button label/state must have followed the pushed-in change, not just its own click.
  const pressed = await a.locator('[data-theme-toggle]').first().getAttribute('aria-pressed');
  check(pressed === 'true', `${name}: tab A's toggle reflects the synced state (aria-pressed)`);

  // Clearing the key hands control back to the device setting (context is colorScheme: dark).
  await a.evaluate(() => {
    localStorage.removeItem('jd-theme');
    window.dispatchEvent(new StorageEvent('storage', { key: 'jd-theme' }));
  });
  check((await theme(a)) === 'dark', `${name}: clearing the key falls back to the device setting`);

  // ---- 7. a live OS change is followed only while no override is stored ----
  await a.emulateMedia({ colorScheme: 'light' });
  await a.waitForTimeout(120);
  check((await theme(a)) === 'light', `${name}: follows a live OS change when unset`);

  await a.evaluate(() => window.jdTheme.set('dark'));
  await a.emulateMedia({ colorScheme: 'dark' });
  await a.emulateMedia({ colorScheme: 'light' });
  await a.waitForTimeout(120);
  check((await theme(a)) === 'dark', `${name}: ignores a live OS change once overridden`);

  await ctx.close();
}

await browser.close();
server.close();

console.log(`\n${pass} passed, ${failures.length} failed`);
if (failures.length) {
  console.log('\nFailures:');
  for (const f of failures) console.log(`  - ${f}`);
}
process.exit(failures.length ? 1 : 0);
