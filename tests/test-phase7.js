/**
 * Phase 7 Test — Product UI Mockup Imagery
 *
 * Tests:
 *   1. Playwright renderer: HTML string → PNG
 *   2. Playwright renderer: HTML file → PNG
 *   3. URL capture: live website → screenshot
 *   4. UI mockup template: HTML file in branded frame
 *   5. UI mockup template via pipeline: full pipeline integration
 *
 * Usage:
 *   node test-phase7.js
 */

import 'dotenv/config';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { renderHTML, renderBrandedHTML, renderFile, captureURL, closeBrowser } from '../renderers/playwright.js';
import { render } from '../pipeline.js';

const brand = JSON.parse(readFileSync('./config/brand.json', 'utf-8'));
const outputDir = './generated/phase7-test';
mkdirSync(outputDir, { recursive: true });

async function test1_htmlString() {
  console.log('\n=== Test 1: HTML string → PNG ===');

  const html = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { margin: 0; display: flex; align-items: center; justify-content: center; height: 100vh; background: #f7f5f2; font-family: sans-serif; }
    .card { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 24px rgba(0,0,0,0.08); text-align: center; }
    .card h1 { font-size: 48px; color: #2d201d; margin: 0; }
    .card p { font-size: 16px; color: #a89f9a; margin-top: 8px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>552</h1>
    <p>apps discovered</p>
  </div>
</body>
</html>`;

  const buffer = await renderHTML(html, { width: 600, height: 400 });
  writeFileSync(`${outputDir}/test1-html-string.png`, buffer);
  console.log(`  Output: ${(buffer.length / 1024).toFixed(0)} KB`);
  console.log('  PASSED');
}

async function test2_htmlFile() {
  console.log('\n=== Test 2: HTML file → PNG ===');

  const buffer = await renderFile('./mockups/app-discovery-dashboard.html', {
    width: 1280,
    height: 800,
  });
  writeFileSync(`${outputDir}/test2-html-file.png`, buffer);
  console.log(`  Output: ${(buffer.length / 1024).toFixed(0)} KB`);
  console.log('  PASSED');
}

async function test3_brandedHTML() {
  console.log('\n=== Test 3: Branded HTML (with Geist fonts) → PNG ===');

  const html = `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      margin: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      background: #f7f5f2;
      font-family: 'Geist', sans-serif;
    }
    .card {
      text-align: center;
    }
    .card h1 {
      font-size: 64px;
      font-weight: 700;
      color: #2d201d;
      margin: 0;
      letter-spacing: -0.03em;
    }
    .card p {
      font-size: 18px;
      font-weight: 400;
      color: #618d57;
      margin-top: 8px;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Geist Font Test</h1>
    <p>This should render in Geist typeface</p>
  </div>
</body>
</html>`;

  const buffer = await renderBrandedHTML(html, { width: 800, height: 400 });
  writeFileSync(`${outputDir}/test3-branded-html.png`, buffer);
  console.log(`  Output: ${(buffer.length / 1024).toFixed(0)} KB`);
  console.log('  PASSED');
}

async function test4_urlCapture() {
  console.log('\n=== Test 4: URL capture → PNG ===');

  const buffer = await captureURL('https://example.com', {
    width: 1280,
    height: 800,
    waitMs: 2000,
  });
  writeFileSync(`${outputDir}/test4-url-capture.png`, buffer);
  console.log(`  Output: ${(buffer.length / 1024).toFixed(0)} KB`);
  console.log('  PASSED');
}

async function test5_uiMockupTemplate() {
  console.log('\n=== Test 5: UI mockup template (branded frame) ===');

  const buffer = await render({
    template: 'ui-mockup',
    data: {
      title: 'App Discovery Dashboard',
      caption: 'Stitchflow automatically discovers every SaaS app across your org',
      mockupFile: './mockups/app-discovery-dashboard.html',
      showBrowserChrome: true,
    },
    platform: { width: 1200, height: 627 },
    brand,
  });
  writeFileSync(`${outputDir}/test5-ui-mockup-framed.png`, buffer);
  console.log(`  Output: ${(buffer.length / 1024).toFixed(0)} KB`);
  console.log('  PASSED');
}

async function test6_uiMockupSquare() {
  console.log('\n=== Test 6: UI mockup template (square format) ===');

  const buffer = await render({
    template: 'ui-mockup',
    data: {
      title: 'App Discovery',
      mockupFile: './mockups/app-discovery-dashboard.html',
      showBrowserChrome: true,
    },
    platform: { width: 1080, height: 1080 },
    brand,
  });
  writeFileSync(`${outputDir}/test6-ui-mockup-square.png`, buffer);
  console.log(`  Output: ${(buffer.length / 1024).toFixed(0)} KB`);
  console.log('  PASSED');
}

// Run all tests
async function main() {
  console.log('Phase 7 Tests: Product UI Mockup Imagery');
  console.log('Output:', outputDir);

  await test1_htmlString();
  await test2_htmlFile();
  await test3_brandedHTML();
  await test4_urlCapture();
  await test5_uiMockupTemplate();
  await test6_uiMockupSquare();

  await closeBrowser();
  console.log('\n=== All Phase 7 tests complete ===');
}

main().catch(async err => {
  console.error('Test failed:', err);
  await closeBrowser();
  process.exit(1);
});
