/**
 * Phase 6 Test — Advanced Control Features
 *
 * Tests:
 *   1. Import validation (all new exports resolve)
 *   2. Refine CLI (refine a previously generated image)
 *   3. Carousel rendering (3 slides with visual consistency)
 *   4. Reference image generation (Gemini with reference)
 *
 * Usage:
 *   node test-phase6.js              # Run all tests
 *   node test-phase6.js --dry-run    # Skip AI calls, test structure only
 */

import 'dotenv/config';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { render, renderWithVariations, refineRendered, renderCarousel, renderWithControl } from '../pipeline.js';
import { generateImage, refineImage, generateWithControl } from '../ai/generate.js';

const dryRun = process.argv.includes('--dry-run');
const brand = JSON.parse(readFileSync('./config/brand.json', 'utf-8'));
const outputDir = './generated/phase6-test';
mkdirSync(outputDir, { recursive: true });

async function test1_imports() {
  console.log('\n=== Test 1: Import validation ===');

  // Check pipeline exports
  console.log('  render:', typeof render);
  console.log('  renderWithVariations:', typeof renderWithVariations);
  console.log('  refineRendered:', typeof refineRendered);
  console.log('  renderCarousel:', typeof renderCarousel);
  console.log('  renderWithControl:', typeof renderWithControl);

  // Check generate exports
  console.log('  generateImage:', typeof generateImage);
  console.log('  refineImage:', typeof refineImage);
  console.log('  generateWithControl:', typeof generateWithControl);

  console.log('  All imports OK');
}

async function test2_refine() {
  console.log('\n=== Test 2: Refine a previously generated image ===');

  if (dryRun) {
    console.log('  [dry-run] Skipping AI refine test');
    return;
  }

  // First, generate a base image
  console.log('  Generating base image...');
  const baseBuffer = await render({
    template: 'hero',
    data: {
      tag: 'BLOG',
      title: 'Shadow IT Discovery',
      subtitle: 'Finding the apps your team actually uses',
    },
    style: 'stitchflow-editorial',
    styleVars: {
      subject: 'an IT admin discovering hidden apps on their network',
      scene: 'A person at a desk reviewing a dashboard showing unknown application icons.',
    },
    platform: { width: 1200, height: 627 },
    brand,
  });
  writeFileSync(`${outputDir}/refine-base.png`, baseBuffer);
  console.log(`  Base: ${(baseBuffer.length / 1024).toFixed(0)} KB`);

  // Now refine it
  console.log('  Refining with feedback...');
  const refined = await refineRendered({
    imageBuffer: baseBuffer,
    feedback: 'Make the illustration warmer with more green tones. Add a small plant on the desk.',
    template: 'hero',
    data: {
      tag: 'BLOG',
      title: 'Shadow IT Discovery',
      subtitle: 'Finding the apps your team actually uses',
    },
    platform: { width: 1200, height: 627 },
    brand,
  });
  writeFileSync(`${outputDir}/refine-result.png`, refined);
  console.log(`  Refined: ${(refined.length / 1024).toFixed(0)} KB`);
  console.log('  Refine test PASSED');
}

async function test3_carousel() {
  console.log('\n=== Test 3: Carousel with visual consistency ===');

  if (dryRun) {
    console.log('  [dry-run] Skipping AI carousel test');
    return;
  }

  const slides = await renderCarousel({
    template: 'carousel-slide',
    slides: [
      {
        data: {
          slideNumber: 1,
          totalSlides: 3,
          title: 'The SaaS Sprawl Problem',
          body: 'Most companies use 3x more apps than they think.',
        },
        styleVars: {
          subject: 'a cluttered desk with too many app icons floating around',
          scene: 'An overwhelmed IT admin surrounded by floating app logos and browser tabs.',
        },
      },
      {
        data: {
          slideNumber: 2,
          totalSlides: 3,
          title: 'Discovery Is Step One',
          body: 'You can\'t manage what you can\'t see.',
        },
        styleVars: {
          subject: 'a person using a magnifying glass to find hidden apps',
          scene: 'An IT admin with a magnifying glass examining a network diagram.',
        },
      },
      {
        data: {
          slideNumber: 3,
          totalSlides: 3,
          title: 'Automate the Audit',
          body: 'Stitchflow connects to your IdP and finds every app.',
        },
        styleVars: {
          subject: 'a clean organized dashboard showing all discovered apps',
          scene: 'A tidy dashboard screen with app icons neatly organized in a grid.',
        },
      },
    ],
    style: 'stitchflow-editorial',
    platform: { width: 1080, height: 1080 },
    brand,
  });

  for (let i = 0; i < slides.length; i++) {
    writeFileSync(`${outputDir}/carousel-slide-${i + 1}.png`, slides[i]);
    console.log(`  Slide ${i + 1}: ${(slides[i].length / 1024).toFixed(0)} KB`);
  }
  console.log('  Carousel test PASSED');
}

async function test4_referenceImage() {
  console.log('\n=== Test 4: Reference image generation ===');

  if (dryRun) {
    console.log('  [dry-run] Skipping reference image test');
    return;
  }

  // Generate a base illustration
  console.log('  Generating base illustration...');
  const base = await generateImage({
    prompt: 'A modern editorial illustration of a person working at a desk with a laptop, flat vector style with warm brown lines (#2d201d) on beige background (#f7f5f2). Clean, professional, minimal.',
    model: 'gemini',
  });
  writeFileSync(`${outputDir}/ref-base.png`, base);

  // Generate a new illustration using the base as reference
  console.log('  Generating with reference...');
  const withRef = await generateImage({
    prompt: 'A modern editorial illustration of a person presenting to a team in a meeting room, flat vector style. Maintain the exact same illustration style, line weight, and color palette as the reference image.',
    model: 'gemini',
    referenceImages: [base],
  });
  writeFileSync(`${outputDir}/ref-guided.png`, withRef);

  console.log(`  Base: ${(base.length / 1024).toFixed(0)} KB`);
  console.log(`  Reference-guided: ${(withRef.length / 1024).toFixed(0)} KB`);
  console.log('  Reference image test PASSED');
}

// Run all tests
async function main() {
  console.log('Phase 6 Tests: Advanced Control');
  console.log(`Mode: ${dryRun ? 'DRY RUN (no AI)' : 'LIVE (with AI calls)'}`);
  console.log('Output:', outputDir);

  await test1_imports();

  if (!dryRun) {
    await test2_refine();
    await test3_carousel();
    await test4_referenceImage();
  }

  console.log('\n=== All tests complete ===');
}

main().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
