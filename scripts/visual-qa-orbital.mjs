import { chromium } from 'playwright';
import { createServer } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function runVisualQA() {
  const server = await createServer({
    root: ROOT,
    server: { port: 5181, host: '127.0.0.1' }
  });
  await server.listen();

  const url = 'http://127.0.0.1:5181/';
  const browser = await chromium.launch();
  
  try {
    const contextDark = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      colorScheme: 'dark'
    });
    const pageDark = await contextDark.newPage();
    await pageDark.goto(url, { waitUntil: 'networkidle' });
    await pageDark.evaluate(() => window.jdTheme.set('dark'));
    await pageDark.waitForTimeout(300);

    // Scroll to #skills section
    const skillsElement = pageDark.locator('#skills');
    await skillsElement.scrollIntoViewIfNeeded();
    await pageDark.waitForTimeout(500);

    await pageDark.screenshot({ path: path.join(ROOT, '../../.tmp/visual-qa-orbital-dark.png'), fullPage: false });
    console.log('Captured .tmp/visual-qa-orbital-dark.png');

    const contextLight = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      colorScheme: 'light'
    });
    const pageLight = await contextLight.newPage();
    await pageLight.goto(url, { waitUntil: 'networkidle' });
    await pageLight.evaluate(() => window.jdTheme.set('light'));
    await pageLight.waitForTimeout(300);

    const skillsLight = pageLight.locator('#skills');
    await skillsLight.scrollIntoViewIfNeeded();
    await pageLight.waitForTimeout(500);

    await pageLight.screenshot({ path: path.join(ROOT, '../../.tmp/visual-qa-orbital-light.png'), fullPage: false });
    console.log('Captured .tmp/visual-qa-orbital-light.png');

  } finally {
    await browser.close();
    await server.close();
  }
}

runVisualQA().catch((err) => {
  console.error(err);
  process.exit(1);
});
