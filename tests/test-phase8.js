/**
 * Phase 8 Test — Content-to-Image Automation
 *
 * Tests:
 *   1. Frontmatter parsing (all 5 sample files)
 *   2. Job mapping (content type → render jobs)
 *   3. Dry-run: blog-post → template-only images for all platforms
 *   4. Dry-run: social-post → feed + square formats
 *   5. Dry-run: quote → quote card across platforms
 *   6. Dry-run: product-screenshot → UI mockup with branded frame
 *   7. Dry-run: full directory batch (all .md files)
 *   8. Platform filter (only specific platforms)
 *
 * Usage:
 *   node test-phase8.js
 */

import 'dotenv/config';
import { readFileSync, existsSync, readdirSync } from 'fs';
import { parseContent, mapToRenderJobs, processContent, processContentBatch } from '../content.js';
import { closeBrowser } from '../renderers/playwright.js';

const outputDir = './generated/phase8-test';

async function test1_frontmatterParsing() {
  console.log('\n=== Test 1: Frontmatter parsing ===');

  const files = [
    'content/saas-sprawl-blog.md',
    'content/shadow-it-stat.md',
    'content/cto-quote.md',
    'content/app-discovery-screenshot.md',
    'content/saas-stats-carousel.md',
  ];

  for (const file of files) {
    const { frontmatter, body } = parseContent(file);
    console.log(`  ${file}: type=${frontmatter.type}, title="${frontmatter.title || '(none)'}"`);

    if (!frontmatter.type) throw new Error(`Missing type in ${file}`);
  }

  console.log('  PASSED');
}

async function test2_jobMapping() {
  console.log('\n=== Test 2: Job mapping ===');

  // Blog post should produce hero + og + social jobs
  const { frontmatter: blog } = parseContent('content/saas-sprawl-blog.md');
  const blogJobs = mapToRenderJobs(blog);
  console.log(`  blog-post: ${blogJobs.length} jobs`);
  if (blogJobs.length < 3) throw new Error(`Expected at least 3 jobs for blog-post, got ${blogJobs.length}`);

  // Social post should produce feed + square jobs
  const { frontmatter: social } = parseContent('content/shadow-it-stat.md');
  const socialJobs = mapToRenderJobs(social);
  console.log(`  social-post: ${socialJobs.length} jobs`);
  if (socialJobs.length < 2) throw new Error(`Expected at least 2 jobs for social-post, got ${socialJobs.length}`);

  // Quote should produce jobs across platforms
  const { frontmatter: quote } = parseContent('content/cto-quote.md');
  const quoteJobs = mapToRenderJobs(quote);
  console.log(`  quote: ${quoteJobs.length} jobs`);
  if (quoteJobs.length < 1) throw new Error(`Expected at least 1 job for quote, got ${quoteJobs.length}`);

  // Product screenshot
  const { frontmatter: screenshot } = parseContent('content/app-discovery-screenshot.md');
  const screenshotJobs = mapToRenderJobs(screenshot);
  console.log(`  product-screenshot: ${screenshotJobs.length} jobs`);

  // Carousel
  const { frontmatter: carousel } = parseContent('content/saas-stats-carousel.md');
  const carouselJobs = mapToRenderJobs(carousel);
  console.log(`  carousel: ${carouselJobs.length} jobs (${carousel.slides.length} slides)`);

  // Platform filter test
  const filteredJobs = mapToRenderJobs(blog, { platforms: ['linkedin_feed'] });
  console.log(`  blog-post (filtered to linkedin_feed): ${filteredJobs.length} jobs`);

  console.log('  PASSED');
}

async function test3_blogPost() {
  console.log('\n=== Test 3: Dry-run blog-post → all platforms ===');

  const result = await processContent('content/saas-sprawl-blog.md', {
    outputDir,
    dryRun: true,
  });

  const totalFiles = Object.values(result.outputs).reduce((sum, files) => sum + files.length, 0);
  console.log(`  Generated: ${totalFiles} images`);
  if (totalFiles < 3) throw new Error(`Expected at least 3 images, got ${totalFiles}`);
  console.log('  PASSED');
}

async function test4_socialPost() {
  console.log('\n=== Test 4: Dry-run social-post → feed + square ===');

  const result = await processContent('content/shadow-it-stat.md', {
    outputDir,
    dryRun: true,
  });

  const totalFiles = Object.values(result.outputs).reduce((sum, files) => sum + files.length, 0);
  console.log(`  Generated: ${totalFiles} images`);
  if (totalFiles < 2) throw new Error(`Expected at least 2 images, got ${totalFiles}`);
  console.log('  PASSED');
}

async function test5_quote() {
  console.log('\n=== Test 5: Dry-run quote → quote cards ===');

  const result = await processContent('content/cto-quote.md', {
    outputDir,
    dryRun: true,
  });

  const totalFiles = Object.values(result.outputs).reduce((sum, files) => sum + files.length, 0);
  console.log(`  Generated: ${totalFiles} images`);
  if (totalFiles < 1) throw new Error(`Expected at least 1 image, got ${totalFiles}`);
  console.log('  PASSED');
}

async function test6_productScreenshot() {
  console.log('\n=== Test 6: Dry-run product-screenshot → UI mockup ===');

  const result = await processContent('content/app-discovery-screenshot.md', {
    outputDir,
    dryRun: true,
  });

  const totalFiles = Object.values(result.outputs).reduce((sum, files) => sum + files.length, 0);
  console.log(`  Generated: ${totalFiles} images`);
  if (totalFiles < 1) throw new Error(`Expected at least 1 image, got ${totalFiles}`);
  console.log('  PASSED');
}

async function test7_directoryBatch() {
  console.log('\n=== Test 7: Dry-run full directory batch ===');

  const results = await processContentBatch(['content/'], {
    outputDir,
    dryRun: true,
  });

  console.log(`  Files processed: ${results.length}`);
  const totalImages = results.reduce(
    (sum, r) => sum + Object.values(r.outputs).reduce((s, files) => s + files.length, 0),
    0
  );
  console.log(`  Total images: ${totalImages}`);

  if (results.length < 4) throw new Error(`Expected at least 4 processed files, got ${results.length}`);
  console.log('  PASSED');
}

async function test8_platformFilter() {
  console.log('\n=== Test 8: Platform filter ===');

  const result = await processContent('content/saas-sprawl-blog.md', {
    outputDir,
    dryRun: true,
    platforms: ['linkedin_feed'],
  });

  const totalFiles = Object.values(result.outputs).reduce((sum, files) => sum + files.length, 0);
  console.log(`  Generated (filtered): ${totalFiles} images`);
  // Should have fewer than the full set
  console.log('  PASSED');
}

// Run all tests
async function main() {
  console.log('Phase 8 Tests: Content-to-Image Automation');
  console.log('Output:', outputDir);

  await test1_frontmatterParsing();
  await test2_jobMapping();
  await test3_blogPost();
  await test4_socialPost();
  await test5_quote();
  await test6_productScreenshot();
  await test7_directoryBatch();
  await test8_platformFilter();

  await closeBrowser();
  console.log('\n=== All Phase 8 tests complete ===');
}

main().catch(async err => {
  console.error('Test failed:', err);
  await closeBrowser().catch(() => {});
  process.exit(1);
});
