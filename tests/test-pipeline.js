/**
 * Test: End-to-end pipeline (template + AI illustration + composite)
 *
 * Requires GEMINI_API_KEY in .env file.
 *
 * Run: node test-pipeline.js
 * Output: generated/pipeline-*.png
 */

import 'dotenv/config';
import { render, renderWithVariations } from '../pipeline.js';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';

const brand = JSON.parse(readFileSync('./config/brand.json', 'utf-8'));

async function main() {
  mkdirSync('./generated', { recursive: true });

  // --- Test 1: Single render (stat-card + AI) ---
  console.log('\n=== Test 1: stat-card + AI illustration ===');
  const single = await render({
    template: 'stat-card',
    data: {
      stat: '552',
      headline: 'apps analyzed',
      subtext: 'Only 8 support SCIM natively',
    },
    prompt: 'flat editorial illustration with warm brown lines on beige background, a person standing at a large screen reviewing colorful app icons arranged in a grid, clean vector style, no text, no gradients',
    platform: { width: 1200, height: 627 },
    brand,
  });
  writeFileSync('./generated/pipeline-stat-card.png', single);
  console.log('Saved: generated/pipeline-stat-card.png');

  // --- Test 2: Hero + AI ---
  console.log('\n=== Test 2: hero + AI illustration ===');
  const heroImg = await render({
    template: 'hero',
    data: {
      title: 'Why SCIM Alone Won\'t Fix Your SaaS Sprawl',
      subtitle: 'A deep dive into the gaps between provisioning and reality.',
      tag: 'Engineering',
    },
    prompt: 'flat editorial illustration with warm brown lines on beige background, tangled wires connecting multiple computer screens showing different app logos, clean vector style, no text, no gradients',
    platform: { width: 1200, height: 627 },
    brand,
  });
  writeFileSync('./generated/pipeline-hero.png', heroImg);
  console.log('Saved: generated/pipeline-hero.png');

  // --- Test 3: Quote card (template-only, no AI) ---
  console.log('\n=== Test 3: quote-card (template-only) ===');
  const quote = await render({
    template: 'quote-card',
    data: {
      quote: 'The average enterprise uses 371 SaaS apps, but IT only manages a fraction of them.',
      attribution: 'Productiv, 2024',
    },
    platform: { width: 1200, height: 627 },
    brand,
  });
  writeFileSync('./generated/pipeline-quote.png', quote);
  console.log('Saved: generated/pipeline-quote.png');

  // --- Test 4: 3 variations ---
  console.log('\n=== Test 4: stat-card with 3 variations ===');
  const variations = await renderWithVariations({
    template: 'stat-card',
    data: {
      stat: '87%',
      headline: 'of IT teams lack visibility',
      subtext: 'into their full SaaS stack',
    },
    prompt: 'flat editorial illustration with warm brown lines on beige background, a person looking through binoculars at a distant landscape of floating app icons, clean vector style, no text, no gradients',
    platform: { width: 1200, height: 627 },
    brand,
    variations: 3,
  });
  variations.forEach((buf, i) => {
    writeFileSync(`./generated/pipeline-variations-${i + 1}.png`, buf);
    console.log(`Saved: generated/pipeline-variations-${i + 1}.png`);
  });

  console.log(`\nDone. Check generated/ folder.`);
}

main().catch(console.error);
