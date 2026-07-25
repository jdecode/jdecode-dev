/**
 * Capture gallery thumbnails for every résumé page in BOTH colour schemes.
 *
 *   node scripts/shoot-thumbs.mjs              # all pages, both modes
 *   node scripts/shoot-thumbs.mjs agency       # one page (substring match)
 *   node scripts/shoot-thumbs.mjs --keep-png   # leave the full-res PNGs in place
 *   node scripts/shoot-thumbs.mjs --review     # also write QA slices to .tmp/theme-review/
 *
 * Output: public/resume/thumbs/<page>-<light|dark>.webp at 900x563.
 *
 * --review additionally walks each page top-to-bottom and writes up to 4
 * viewport-sized PNG slices per page/mode, for eyeballing the whole design
 * rather than just the fold. Those land in .tmp/ (gitignored), never in public/.
 *
 * The colour scheme is driven purely by Playwright's `colorScheme` option, i.e.
 * `prefers-color-scheme`, against a context with empty localStorage. So a correct
 * capture also *proves* each page's device-default theme resolution works — see
 * the luminance assertion below, which fails the run if a page ignores the setting.
 */
import { chromium } from 'playwright';
import { execFile } from 'node:child_process';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const run = promisify(execFile);

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RESUME_DIR = path.join(ROOT, 'public', 'resume');
const THUMB_DIR = path.join(RESUME_DIR, 'thumbs');
const REVIEW_DIR = path.join(ROOT, '.tmp', 'theme-review');

/** Keep in sync with the `pages` list in src/components/Resumes.vue. */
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

const MODES = ['light', 'dark'];

// 16:10 capture, downscaled to the 900x563 the gallery renders at.
const SHOT = { width: 1440, height: 900 };
const THUMB = { width: 900, height: 563 };
const SCALE = 2;

const argv = process.argv.slice(2);
const keepPng = argv.includes('--keep-png');
const review = argv.includes('--review');
const filters = argv.filter((a) => !a.startsWith('--'));
const targets = filters.length ? PAGES.filter((p) => filters.some((f) => p.includes(f))) : PAGES;

if (!targets.length) {
  console.error(`No pages matched ${filters.join(', ')}. Known pages:\n  ${PAGES.join('\n  ')}`);
  process.exit(1);
}

/** Relative luminance of an "rgb(r, g, b)" string, 0 (black) … 1 (white). */
function luminance(cssColor) {
  const m = cssColor.match(/(\d+(?:\.\d+)?)/g);
  if (!m || m.length < 3) return null;
  const [r, g, b] = m.slice(0, 3).map(Number);
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

await mkdir(THUMB_DIR, { recursive: true });
// Reports are QA output, so they live in .tmp/ — public/ is what gets deployed.
await mkdir(REVIEW_DIR, { recursive: true });

const browser = await chromium.launch();
const report = [];
let failures = 0;

for (const page of targets) {
  for (const mode of MODES) {
    const label = `${page}-${mode}`;
    const context = await browser.newContext({
      colorScheme: mode,
      reducedMotion: 'reduce',
      viewport: SHOT,
      deviceScaleFactor: SCALE,
    });
    const tab = await context.newPage();
    const problems = [];
    tab.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));

    try {
      await tab.goto(pathToFileURL(path.join(RESUME_DIR, `${page}.html`)).href, {
        waitUntil: 'load',
        timeout: 45_000,
      });

      // Tailwind Play CDN compiles after load; wait until the body actually has paint.
      await tab
        .waitForFunction(
          () => {
            const bg = getComputedStyle(document.body).backgroundColor;
            const htmlBg = getComputedStyle(document.documentElement).backgroundColor;
            return bg !== 'rgba(0, 0, 0, 0)' || htmlBg !== 'rgba(0, 0, 0, 0)';
          },
          { timeout: 20_000 },
        )
        .catch(() => problems.push('body never got a background colour'));

      await tab.evaluate(() => document.fonts.ready);
      await tab.waitForLoadState('networkidle').catch(() => {});

      // Freeze scroll-reveal + animation state so captures are deterministic.
      await tab.addStyleTag({
        content: `*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;
          transition-duration:0s!important;transition-delay:0s!important}
          .reveal,[class*="reveal"]{opacity:1!important;transform:none!important}`,
      });
      await tab.waitForTimeout(450);

      // What theme did the page actually resolve to, with only the OS hint to go on?
      const observed = await tab.evaluate(() => {
        const pick = (el) => {
          for (let n = el; n; n = n.parentElement) {
            const c = getComputedStyle(n).backgroundColor;
            if (c && c !== 'rgba(0, 0, 0, 0)' && !c.endsWith(', 0)')) return c;
          }
          return getComputedStyle(document.body).backgroundColor;
        };
        return {
          bg: pick(document.body),
          fg: getComputedStyle(document.body).color,
          dataTheme: document.documentElement.getAttribute('data-theme'),
          darkClass: document.documentElement.classList.contains('dark'),
          hasToggle: !!document.querySelector('[data-theme-toggle], #themeToggle'),
          scrollW: document.documentElement.scrollWidth,
          clientW: document.documentElement.clientWidth,
        };
      });

      const bgLum = luminance(observed.bg);
      const fgLum = luminance(observed.fg);

      if (bgLum !== null) {
        if (mode === 'dark' && bgLum > 0.25) problems.push(`dark mode but background is light (L=${bgLum.toFixed(3)} ${observed.bg})`);
        if (mode === 'light' && bgLum < 0.55) problems.push(`light mode but background is dark (L=${bgLum.toFixed(3)} ${observed.bg})`);
      }
      if (bgLum !== null && fgLum !== null && Math.abs(bgLum - fgLum) < 0.15) {
        problems.push(`body text barely contrasts with background (bg L=${bgLum.toFixed(3)}, fg L=${fgLum.toFixed(3)})`);
      }
      if (!observed.hasToggle) problems.push('no theme toggle found (#themeToggle / [data-theme-toggle])');
      if (observed.scrollW > observed.clientW + 2) {
        problems.push(`horizontal overflow: scrollWidth ${observed.scrollW} > clientWidth ${observed.clientW}`);
      }

      const png = path.join(THUMB_DIR, `${label}.png`);
      const webp = path.join(THUMB_DIR, `${label}.webp`);
      await tab.screenshot({ path: png, fullPage: false });
      await run('convert', [png, '-resize', `${THUMB.width}x${THUMB.height}!`, '-quality', '82', webp]);
      if (!keepPng) await rm(png, { force: true });

      // QA slices: walk the page a viewport at a time so the whole design can be eyeballed.
      if (review) {
        const total = await tab.evaluate(() => document.documentElement.scrollHeight);
        const slices = Math.min(4, Math.max(1, Math.ceil(total / SHOT.height)));
        const step = slices > 1 ? (total - SHOT.height) / (slices - 1) : 0;
        for (let i = 0; i < slices; i++) {
          const y = Math.round(step * i);
          await tab.evaluate((top) => window.scrollTo(0, top), y);
          await tab.waitForTimeout(250);
          await tab.screenshot({
            path: path.join(REVIEW_DIR, `${label}-s${i + 1}.png`),
            fullPage: false,
            scale: 'css',
          });
        }
        await tab.evaluate(() => window.scrollTo(0, 0));
      }

      report.push({ page, mode, ...observed, bgLum, fgLum, problems });
      const mark = problems.length ? '!!' : 'ok';
      console.log(`  ${mark} ${label.padEnd(26)} bg=${observed.bg.padEnd(22)} L=${bgLum?.toFixed(3) ?? '?'}`);
      for (const p of problems) console.log(`       ↳ ${p}`);
      failures += problems.length ? 1 : 0;
    } catch (err) {
      console.log(`  XX ${label.padEnd(26)} ${err.message.split('\n')[0]}`);
      report.push({ page, mode, problems: [`threw: ${err.message}`] });
      failures += 1;
    } finally {
      await context.close();
    }
  }
}

await browser.close();

// Per-page runs get their own report file so parallel invocations can't clobber each other.
const reportName = filters.length ? `capture-report-${targets.join('_')}.json` : 'capture-report.json';
await writeFile(path.join(REVIEW_DIR, reportName), JSON.stringify(report, null, 2));

console.log(
  `\n${report.length} captures, ${failures} with problems ` +
    `→ public/resume/thumbs/  (report: .tmp/theme-review/${reportName})` +
    (review ? `\nQA slices → .tmp/theme-review/` : ''),
);
process.exit(failures ? 1 : 0);
