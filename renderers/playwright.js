/**
 * Playwright Renderer
 *
 * Second rendering engine alongside Satori. Handles complex layouts
 * that Satori can't: CSS Grid, box-shadow, SVG icons, gradients,
 * complex hover states, real browser rendering.
 *
 * Three modes:
 *   1. HTML string → headless Chrome → PNG buffer
 *   2. HTML file path → headless Chrome → PNG buffer
 *   3. URL → navigate → screenshot PNG buffer
 *
 * Usage:
 *   import { renderHTML, renderFile, captureURL, closeBrowser } from './playwright.js';
 *
 *   const png = await renderHTML('<div>Hello</div>', { width: 1200, height: 627 });
 *   const png = await renderFile('./mockups/dashboard.html', { width: 1200, height: 627 });
 *   const png = await captureURL('https://help.slack.com/...', { selector: '.article-body' });
 *
 *   // Always close when done with batch operations
 *   await closeBrowser();
 */

import { chromium } from 'playwright';
import { readFileSync } from 'fs';
import { resolve } from 'path';

let browser = null;

/**
 * Get or launch the shared browser instance.
 * Reuses a single browser across multiple renders for performance.
 */
async function getBrowser() {
  if (!browser) {
    browser = await chromium.launch({ headless: true });
  }
  return browser;
}

/**
 * Close the shared browser instance.
 * Call this after batch operations to free resources.
 */
export async function closeBrowser() {
  if (browser) {
    await browser.close();
    browser = null;
  }
}

/**
 * Render an HTML string to PNG.
 *
 * @param {string} html - Full HTML string (including <html>, <head>, etc.)
 * @param {Object} options
 * @param {number} options.width - Viewport width
 * @param {number} options.height - Viewport height
 * @param {number} [options.deviceScaleFactor=2] - Retina scaling (2x for crisp output)
 * @param {string} [options.selector] - CSS selector to screenshot (instead of full page)
 * @param {number} [options.waitMs=0] - Wait after load (for animations/fonts)
 * @returns {Promise<Buffer>} PNG buffer
 */
export async function renderHTML(html, { width, height, deviceScaleFactor = 2, selector, waitMs = 0 }) {
  const b = await getBrowser();
  const page = await b.newPage({
    viewport: { width, height },
    deviceScaleFactor,
  });

  await page.setContent(html, { waitUntil: 'networkidle' });

  if (waitMs > 0) {
    await page.waitForTimeout(waitMs);
  }

  let buffer;
  if (selector) {
    const element = await page.$(selector);
    if (!element) throw new Error(`Selector "${selector}" not found in HTML`);
    buffer = await element.screenshot({ type: 'png' });
  } else {
    buffer = await page.screenshot({ type: 'png', fullPage: false });
  }

  await page.close();
  return buffer;
}

/**
 * Render an HTML file to PNG.
 *
 * @param {string} filePath - Path to HTML file
 * @param {Object} options - Same as renderHTML options
 * @returns {Promise<Buffer>} PNG buffer
 */
export async function renderFile(filePath, options) {
  const absolutePath = resolve(filePath);
  const html = readFileSync(absolutePath, 'utf-8');
  return renderHTML(html, options);
}

/**
 * Capture a screenshot of a live URL.
 *
 * @param {string} url - URL to navigate to
 * @param {Object} options
 * @param {number} [options.width=1280] - Viewport width
 * @param {number} [options.height=800] - Viewport height
 * @param {number} [options.deviceScaleFactor=2] - Retina scaling
 * @param {string} [options.selector] - CSS selector to capture (instead of full page)
 * @param {number} [options.waitMs=1000] - Wait after load (for dynamic content)
 * @param {boolean} [options.fullPage=false] - Capture full scrollable page
 * @param {Object} [options.clip] - Clip region { x, y, width, height }
 * @returns {Promise<Buffer>} PNG buffer
 */
export async function captureURL(url, {
  width = 1280,
  height = 800,
  deviceScaleFactor = 2,
  selector,
  waitMs = 1000,
  fullPage = false,
  clip,
} = {}) {
  const b = await getBrowser();
  const page = await b.newPage({
    viewport: { width, height },
    deviceScaleFactor,
  });

  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

  if (waitMs > 0) {
    await page.waitForTimeout(waitMs);
  }

  let buffer;
  if (selector) {
    const element = await page.$(selector);
    if (!element) throw new Error(`Selector "${selector}" not found at ${url}`);
    buffer = await element.screenshot({ type: 'png' });
  } else {
    buffer = await page.screenshot({ type: 'png', fullPage, clip });
  }

  await page.close();
  return buffer;
}

/**
 * Render an HTML string with Stitchflow brand fonts injected.
 * Loads Geist font files as base64 @font-face declarations.
 *
 * @param {string} html - HTML string (fonts will be injected into <head>)
 * @param {Object} options - Same as renderHTML options
 * @param {Object} [options.brand] - Brand config (for font paths)
 * @returns {Promise<Buffer>} PNG buffer
 */
export async function renderBrandedHTML(html, options) {
  const fontCSS = buildFontCSS();
  const injected = html.replace('</head>', `<style>${fontCSS}</style></head>`);
  return renderHTML(injected, options);
}

/**
 * Build @font-face CSS for Geist fonts using base64 embedding.
 * This ensures fonts render correctly in the headless browser
 * without needing network access or file:// URLs.
 */
function buildFontCSS() {
  const fonts = [
    { weight: 400, file: './fonts/Geist-Regular.otf' },
    { weight: 500, file: './fonts/Geist-Medium.otf' },
    { weight: 600, file: './fonts/Geist-SemiBold.otf' },
    { weight: 700, file: './fonts/Geist-Bold.otf' },
  ];

  return fonts.map(f => {
    const data = readFileSync(f.file).toString('base64');
    return `@font-face {
  font-family: 'Geist';
  font-weight: ${f.weight};
  font-style: normal;
  src: url(data:font/otf;base64,${data}) format('opentype');
}`;
  }).join('\n');
}
