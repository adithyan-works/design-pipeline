/**
 * Capture CLI
 *
 * Take screenshots of URLs or local HTML files using Playwright.
 * Outputs raw PNG or composited into a branded frame.
 *
 * Usage:
 *   node capture.js <url-or-file> [options]
 *
 * Examples:
 *   # Screenshot a help center page
 *   node capture.js "https://help.slack.com/articles/..." --output captures/slack-settings.png
 *
 *   # Capture a specific section
 *   node capture.js "https://docs.google.com/..." --selector ".main-content" --output captures/gdocs.png
 *
 *   # Render a local mock UI
 *   node capture.js mockups/dashboard.html --width 1200 --height 800 --output captures/dashboard.png
 *
 *   # Composite into a branded frame (stat-card template with screenshot as illustration)
 *   node capture.js mockups/dashboard.html --frame stat-card --frame-data '{"stat":"85%","headline":"adoption rate"}'
 */

import 'dotenv/config';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { dirname, extname } from 'path';
import { captureURL, renderFile, renderBrandedHTML, closeBrowser } from './renderers/playwright.js';

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === '--help') {
    printHelp();
    process.exit(0);
  }

  const target = args[0];

  // Parse options
  const opts = {};
  for (let i = 1; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--output' && args[i + 1]) opts.output = args[++i];
    else if (arg === '--width' && args[i + 1]) opts.width = parseInt(args[++i], 10);
    else if (arg === '--height' && args[i + 1]) opts.height = parseInt(args[++i], 10);
    else if (arg === '--selector' && args[i + 1]) opts.selector = args[++i];
    else if (arg === '--wait' && args[i + 1]) opts.waitMs = parseInt(args[++i], 10);
    else if (arg === '--scale' && args[i + 1]) opts.deviceScaleFactor = parseInt(args[++i], 10);
    else if (arg === '--full-page') opts.fullPage = true;
  }

  const width = opts.width || 1280;
  const height = opts.height || 800;
  const output = opts.output || `./captures/capture-${Date.now()}.png`;

  // Ensure output directory exists
  const outDir = dirname(output);
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

  console.log(`Target:   ${target}`);
  console.log(`Viewport: ${width}x${height}`);
  if (opts.selector) console.log(`Selector: ${opts.selector}`);
  console.log(`Output:   ${output}`);
  console.log('---');

  let buffer;
  const isURL = target.startsWith('http://') || target.startsWith('https://');
  const isHTML = extname(target) === '.html';

  if (isURL) {
    console.log('Capturing URL...');
    buffer = await captureURL(target, {
      width,
      height,
      selector: opts.selector,
      waitMs: opts.waitMs || 1000,
      fullPage: opts.fullPage,
      deviceScaleFactor: opts.deviceScaleFactor || 2,
    });
  } else if (isHTML) {
    console.log('Rendering HTML file...');
    buffer = await renderFile(target, {
      width,
      height,
      selector: opts.selector,
      waitMs: opts.waitMs || 0,
      deviceScaleFactor: opts.deviceScaleFactor || 2,
    });
  } else {
    console.error(`Unknown target type: ${target}`);
    console.error('Provide a URL (https://...) or an HTML file path (.html)');
    process.exit(1);
  }

  writeFileSync(output, buffer);
  console.log(`Saved: ${output} (${(buffer.length / 1024).toFixed(0)} KB)`);

  await closeBrowser();
}

function printHelp() {
  console.log('Usage: node capture.js <url-or-file> [options]');
  console.log('');
  console.log('Options:');
  console.log('  --output <path>     Output file path (default: ./captures/capture-<timestamp>.png)');
  console.log('  --width <px>        Viewport width (default: 1280)');
  console.log('  --height <px>       Viewport height (default: 800)');
  console.log('  --selector <css>    CSS selector to screenshot (instead of full viewport)');
  console.log('  --wait <ms>         Wait after page load (default: 1000 for URLs, 0 for files)');
  console.log('  --scale <n>         Device scale factor (default: 2 for retina)');
  console.log('  --full-page         Capture full scrollable page');
  console.log('');
  console.log('Examples:');
  console.log('  node capture.js "https://help.slack.com/articles/..." --output captures/slack.png');
  console.log('  node capture.js mockups/dashboard.html --width 1200 --height 800');
  console.log('  node capture.js "https://docs.example.com" --selector ".main-content"');
}

main().catch(err => {
  console.error('Capture failed:', err.message);
  closeBrowser().then(() => process.exit(1));
});
