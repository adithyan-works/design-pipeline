/**
 * UI Mockup Template (Playwright-rendered)
 *
 * Renders a product UI screenshot inside a branded frame with:
 *   - Header bar with title + brand accent
 *   - Browser chrome (optional dots + URL bar)
 *   - The actual UI screenshot filling the main area
 *   - Optional caption bar at the bottom
 *
 * Unlike other templates that use Satori, this one uses Playwright
 * to render the full HTML mockup (supports CSS Grid, shadows, etc.).
 *
 * Data:
 *   - title: Frame title (shown above the mockup)
 *   - caption: Optional bottom caption
 *   - mockupHTML: Inline HTML string for the UI content
 *   - mockupFile: Path to an HTML file (alternative to mockupHTML)
 *   - mockupURL: URL to capture (alternative to mockupHTML/mockupFile)
 *   - selector: CSS selector within the mockup to capture
 *   - showBrowserChrome: Whether to show browser dots + URL bar (default: true)
 *
 * Same interface as Satori templates:
 *   async (data, platform, brand) → { pngBuffer, illustrationZone }
 */

import sharp from 'sharp';
import { renderHTML, renderBrandedHTML, renderFile, captureURL, closeBrowser } from '../renderers/playwright.js';

export async function uiMockup(data, platform, brand) {
  const {
    title = '',
    caption = '',
    mockupHTML,
    mockupFile,
    mockupURL,
    selector,
    showBrowserChrome = true,
  } = data;

  const { width, height } = platform;
  const colors = brand.colors;

  // Layout dimensions
  const padding = Math.round(width * 0.04);
  const headerHeight = title ? Math.round(height * 0.1) : 0;
  const chromeHeight = showBrowserChrome ? Math.round(height * 0.045) : 0;
  const captionHeight = caption ? Math.round(height * 0.08) : 0;
  const mockupHeight = height - headerHeight - chromeHeight - captionHeight - (padding * 2);
  const mockupWidth = width - (padding * 2);

  // Step 1: Capture/render the UI mockup content
  let mockupBuffer;
  if (mockupURL) {
    mockupBuffer = await captureURL(mockupURL, {
      width: mockupWidth,
      height: mockupHeight,
      selector,
      deviceScaleFactor: 2,
    });
  } else if (mockupFile) {
    mockupBuffer = await renderFile(mockupFile, {
      width: mockupWidth,
      height: mockupHeight,
      selector,
      deviceScaleFactor: 2,
    });
  } else if (mockupHTML) {
    mockupBuffer = await renderBrandedHTML(mockupHTML, {
      width: mockupWidth,
      height: mockupHeight,
      selector,
      deviceScaleFactor: 2,
    });
  } else {
    throw new Error('ui-mockup template requires mockupHTML, mockupFile, or mockupURL in data');
  }

  // Step 2: Build the branded frame as HTML and render with Playwright
  const frameHTML = buildFrameHTML({
    title,
    caption,
    showBrowserChrome,
    width,
    height,
    padding,
    headerHeight,
    chromeHeight,
    captionHeight,
    mockupWidth,
    mockupHeight,
    colors,
  });

  const frameBuffer = await renderBrandedHTML(frameHTML, {
    width,
    height,
    deviceScaleFactor: 2,
  });

  // Step 3: Composite the mockup screenshot into the frame
  const mockupResized = await sharp(mockupBuffer)
    .resize(mockupWidth * 2, mockupHeight * 2, { fit: 'cover', position: 'top' })
    .toBuffer();

  const compositeX = padding * 2; // 2x for deviceScaleFactor
  const compositeY = (headerHeight + chromeHeight + padding) * 2;

  const finalBuffer = await sharp(frameBuffer)
    .composite([{
      input: mockupResized,
      left: compositeX,
      top: compositeY,
    }])
    .png({ compressionLevel: 6 })
    .toBuffer();

  // UI mockup templates don't have AI illustration zones
  return { pngBuffer: finalBuffer, illustrationZone: null };
}

function buildFrameHTML({
  title,
  caption,
  showBrowserChrome,
  width,
  height,
  padding,
  headerHeight,
  chromeHeight,
  captionHeight,
  mockupWidth,
  mockupHeight,
  colors,
}) {
  const accentColor = colors.accent;
  const bgColor = colors.background;
  const textColor = colors.primary;

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: ${width}px;
      height: ${height}px;
      background: ${bgColor};
      font-family: 'Geist', -apple-system, sans-serif;
      overflow: hidden;
    }
    .frame {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: ${padding}px;
    }
    .header {
      height: ${headerHeight}px;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .header-accent {
      width: 4px;
      height: 60%;
      background: ${accentColor};
      border-radius: 2px;
    }
    .header-title {
      font-size: ${Math.round(headerHeight * 0.4)}px;
      font-weight: 600;
      color: ${textColor};
      letter-spacing: -0.02em;
    }
    .browser-chrome {
      height: ${chromeHeight}px;
      background: #e8e4e0;
      border-radius: 8px 8px 0 0;
      display: flex;
      align-items: center;
      padding: 0 14px;
      gap: 8px;
    }
    .dot {
      width: ${Math.round(chromeHeight * 0.22)}px;
      height: ${Math.round(chromeHeight * 0.22)}px;
      border-radius: 50%;
      background: #c8c3be;
    }
    .url-bar {
      flex: 1;
      height: 55%;
      background: ${bgColor};
      border-radius: 4px;
      margin-left: 12px;
    }
    .mockup-area {
      width: ${mockupWidth}px;
      height: ${mockupHeight}px;
      background: #ffffff;
      border: 1px solid #e0dbd6;
      ${showBrowserChrome ? '' : 'border-radius: 8px;'}
      ${showBrowserChrome ? 'border-top: none;' : ''}
      overflow: hidden;
    }
    .caption {
      height: ${captionHeight}px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .caption-text {
      font-size: ${Math.round(captionHeight * 0.35)}px;
      color: ${textColor}99;
      font-weight: 400;
    }
  </style>
</head>
<body>
  <div class="frame">
    ${title ? `
    <div class="header">
      <div class="header-accent"></div>
      <div class="header-title">${escapeHTML(title)}</div>
    </div>
    ` : ''}
    ${showBrowserChrome ? `
    <div class="browser-chrome">
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="url-bar"></div>
    </div>
    ` : ''}
    <div class="mockup-area">
      <!-- Mockup screenshot composited here -->
    </div>
    ${caption ? `
    <div class="caption">
      <span class="caption-text">${escapeHTML(caption)}</span>
    </div>
    ` : ''}
  </div>
</body>
</html>`;
}

function escapeHTML(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
