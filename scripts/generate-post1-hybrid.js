import 'dotenv/config';
import { generateImage } from './ai/generate.js';
import satori from 'satori';
import sharp from 'sharp';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';

const OUT = 'generated/company-test-hybrid';
mkdirSync(OUT, { recursive: true });

// Load Geist font for Satori
const geistBold = readFileSync('fonts/Geist-Bold.otf');
const geistRegular = readFileSync('fonts/Geist-Regular.otf');

// Step 1: Generate AI visual ONLY (browser tabs, no text)
async function generateVisual(bgColor, bgName) {
  const subtleLineColor = bgColor === '#1e1614' ? '#2a2220' : '#ede8e2';

  const prompt = `A premium flat illustration for a LinkedIn marketing image (landscape 16:9, 1536x1024px).

On a ${bgName} (${bgColor}) background with very subtle organic curved lines in ${subtleLineColor} (barely visible texture):

A CASCADE OF BROWSER TABS representing overwhelming manual work. The tabs should look like they're toppling or collapsing — a visual metaphor for chaos.

30+ browser tabs arranged in a cascading pattern from upper-left flowing down and to the right. Each tab is a clean, flat-illustrated browser tab shape with:
- Real app brand colors and logos
- Apps include: Figma (purple/orange), ChatGPT (teal), Google Drive (Google colors), Slack (purple), Jira (blue), Adobe (red), GitHub (black), Notion (black/white), Trello (blue), Asana (coral), Zoom (blue), Salesforce (blue), etc.
- The tabs should look like PREMIUM flat illustration — the same quality as a Swiss Army knife product illustration, NOT clipart or stock illustration
- Each tab has the app's actual brand colors
- The cascade creates a sense of instability and overwhelm

The tabs should fill roughly 60% of the canvas, leaving space for text overlay at top and bottom-right.

Style: Premium flat vector illustration. Think Apple product marketing or Anthropic editorial quality. Clean, modern, intentional. NOT cartoon-like or clipart-style.

Do not include: any text, headlines, labels, badges, timestamps, people, characters, robots, faces, hands, ALL CAPS text, pure black (#000000), gradients, heavy drop shadows, 3D effects.`;

  console.log(`Generating AI visual (${bgName})...`);
  const buffer = await generateImage({ prompt });
  return buffer;
}

// Step 2: Create Satori text overlay
async function createTextOverlay(bgColor, width = 1536, height = 1024) {
  const textColor = bgColor === '#1e1614' ? '#f7f5f2' : '#2d201d';

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 80px',
          fontFamily: 'Geist',
        },
        children: [
          // Top section: Headline + Ticket closed badge
          {
            type: 'div',
            props: {
              style: { display: 'flex', flexDirection: 'column', gap: '20px' },
              children: [
                // Headline
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: 72,
                      fontWeight: 700,
                      color: textColor,
                      lineHeight: 1.1,
                    },
                    children: 'Your offboarding process:',
                  },
                },
                // Ticket closed badge
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      fontSize: 28,
                      color: textColor,
                    },
                    children: [
                      {
                        type: 'div',
                        props: {
                          style: {
                            width: 40,
                            height: 40,
                            borderRadius: 20,
                            backgroundColor: '#618d57',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 24,
                            color: '#ffffff',
                          },
                          children: '✓',
                        },
                      },
                      {
                        type: 'span',
                        props: { children: 'Ticket closed' },
                      },
                    ],
                  },
                },
              ],
            },
          },
          // Bottom section: Subtext + 3 months marker
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '20px',
              },
              children: [
                // 3 months later marker
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '16px 24px',
                      backgroundColor: bgColor === '#1e1614' ? '#2a2220' : '#e0d5c8',
                      borderRadius: 12,
                      fontSize: 24,
                      color: '#a89f9a',
                    },
                    children: [
                      {
                        type: 'span',
                        props: { children: '🕐' },
                      },
                      {
                        type: 'span',
                        props: { children: '3 months later' },
                      },
                    ],
                  },
                },
                // Subtext
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: 42,
                      fontWeight: 400,
                      color: textColor,
                      textAlign: 'right',
                      lineHeight: 1.3,
                    },
                    children: 'Three months later, they still have access.',
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width,
      height,
      fonts: [
        {
          name: 'Geist',
          data: geistBold,
          weight: 700,
          style: 'normal',
        },
        {
          name: 'Geist',
          data: geistRegular,
          weight: 400,
          style: 'normal',
        },
      ],
    }
  );

  return Buffer.from(svg);
}

// Step 3: Composite with Sharp
async function composite(visualBuffer, textSvgBuffer, outputPath) {
  console.log(`Compositing layers...`);

  // Get dimensions of the visual image
  const metadata = await sharp(visualBuffer).metadata();
  const { width, height } = metadata;

  // Convert SVG to PNG at same dimensions
  const textPngBuffer = await sharp(textSvgBuffer)
    .resize(width, height)
    .png()
    .toBuffer();

  // Composite
  await sharp(visualBuffer)
    .composite([
      {
        input: textPngBuffer,
        blend: 'over',
      },
    ])
    .png()
    .toFile(outputPath);

  console.log(`✓ Saved: ${outputPath}`);
}

// Main execution
async function main() {
  console.log('Post 1 — Hybrid Pipeline Test');
  console.log('Satori (text overlay) + Gemini (visual) + Sharp (composite)\n');

  const variants = [
    { color: '#f7f5f2', name: 'Warm cream', label: 'beige' },
    { color: '#1e1614', name: 'Deep warm brown', label: 'dark' },
    { color: '#eb6548', name: 'Alert coral', label: 'coral' },
  ];

  for (const variant of variants) {
    console.log(`\n━━━ ${variant.name} variant ━━━`);

    // Step 1: Generate AI visual (no text)
    const visualBuffer = await generateVisual(variant.color, variant.name);

    // Step 2: Create Satori text overlay
    const textBuffer = await createTextOverlay(variant.color);

    // Step 3: Composite
    const outputPath = `${OUT}/post1-${variant.label}-hybrid.png`;
    await composite(visualBuffer, textBuffer, outputPath);
  }

  console.log(`\nDone! Hybrid images in ${OUT}/`);
}

main().catch(console.error);
