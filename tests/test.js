/**
 * Test: Generate all template types at multiple platform sizes
 *
 * Run: node test.js
 * Output: generated/test-{template}-{width}x{height}.png
 */

import { getTemplate } from '../templates/index.js';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';

const brand = JSON.parse(readFileSync('./config/brand.json', 'utf-8'));

const testCases = [
  {
    template: 'stat-card',
    data: {
      stat: '552',
      headline: 'apps analyzed',
      subtext: 'Only 8 support SCIM natively',
    },
    platforms: [
      { width: 1200, height: 627 },
      { width: 1080, height: 1080 },
    ],
  },
  {
    template: 'quote-card',
    data: {
      quote: 'The average enterprise uses 371 SaaS apps, but IT only manages a fraction of them.',
      attribution: 'Productiv, 2024',
    },
    platforms: [
      { width: 1200, height: 627 },
      { width: 1080, height: 1080 },
    ],
  },
  {
    template: 'hero',
    data: {
      title: 'Why SCIM Alone Won\'t Fix Your SaaS Sprawl',
      subtitle: 'A deep dive into the gaps between provisioning and reality.',
      tag: 'Engineering',
    },
    platforms: [
      { width: 1200, height: 627 },
    ],
  },
  {
    template: 'og-card',
    data: {
      title: 'SaaS Management for IT Teams',
      description: 'Automate user provisioning, detect shadow IT, and reduce SaaS spend.',
    },
    platforms: [
      { width: 1200, height: 630 },
    ],
  },
  {
    template: 'carousel-slide',
    data: {
      title: 'Step 1: Discover Shadow IT',
      body: 'Find apps your team uses that IT never approved.',
      slideNumber: 1,
      totalSlides: 4,
    },
    platforms: [
      { width: 1080, height: 1080 },
    ],
  },
];

async function main() {
  mkdirSync('./generated', { recursive: true });

  let total = 0;

  for (const testCase of testCases) {
    const render = getTemplate(testCase.template);

    for (const dims of testCase.platforms) {
      const { pngBuffer, illustrationZone } = await render(
        testCase.data,
        dims,
        brand
      );

      const filename = `test-${testCase.template}-${dims.width}x${dims.height}.png`;
      writeFileSync(`./generated/${filename}`, pngBuffer);
      console.log(`Saved: generated/${filename} (${(pngBuffer.length / 1024).toFixed(0)} KB)`);
      console.log(`  Illustration zone: ${JSON.stringify(illustrationZone)}`);
      total++;
    }
  }

  console.log(`\nDone. ${total} images generated. Check generated/ folder.`);
}

main().catch(console.error);
