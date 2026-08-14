import { chromium } from 'playwright';
import { createServer } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function runVisualQA() {
  console.log('Starting Vite server for Visual QA...');
  const server = await createServer({
    root: ROOT,
    server: { port: 5179, host: '127.0.0.1' }
  });
  await server.listen();

  const url = 'http://127.0.0.1:5179/';
  console.log(`Vite server listening at ${url}`);

  const browser = await chromium.launch();
  
  try {
    // 1. Desktop Light Mode
    const contextLight = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      colorScheme: 'light'
    });
    const pageLight = await contextLight.newPage();
    await pageLight.goto(url, { waitUntil: 'networkidle' });
    await pageLight.screenshot({ path: path.join(ROOT, '.tmp/visual-qa-main-light.png'), fullPage: true });
    console.log('Captured .tmp/visual-qa-main-light.png');
    await contextLight.close();

    // 2. Desktop Dark Mode
    const contextDark = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      colorScheme: 'dark'
    });
    const pageDark = await contextDark.newPage();
    await pageDark.goto(url, { waitUntil: 'networkidle' });
    await pageDark.evaluate(() => window.jdTheme.set('dark'));
    await pageDark.waitForTimeout(300);
    await pageDark.screenshot({ path: path.join(ROOT, '.tmp/visual-qa-main-dark.png'), fullPage: true });
    console.log('Captured .tmp/visual-qa-main-dark.png');
    await contextDark.close();

    // 3. Mobile Dark Mode
    const contextMobileDark = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      colorScheme: 'dark'
    });
    const pageMobileDark = await contextMobileDark.newPage();
    await pageMobileDark.goto(url, { waitUntil: 'networkidle' });
    await pageMobileDark.evaluate(() => window.jdTheme.set('dark'));
    await pageMobileDark.waitForTimeout(300);
    await pageMobileDark.screenshot({ path: path.join(ROOT, '.tmp/visual-qa-main-mobile-dark.png'), fullPage: true });
    console.log('Captured .tmp/visual-qa-main-mobile-dark.png');
    await contextMobileDark.close();

  } finally {
    await browser.close();
    await server.close();
  }

  console.log('Visual QA screenshots generated successfully!');
}

runVisualQA().catch((err) => {
  console.error('Visual QA failed:', err);
  process.exit(1);
});
