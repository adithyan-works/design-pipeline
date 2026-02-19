/**
 * Bulk Runner
 *
 * Processes a batch of items through the full pipeline:
 * template → AI illustration (with cache + retry) → composite → save.
 *
 * Features:
 *   - Concurrent processing with p-limit
 *   - Progress tracking in progress.json (resume interrupted batches)
 *   - AI caching (same prompt = 1 API call, reuse across platforms)
 *   - Retry with exponential backoff (429, 503, 500)
 *   - 3 variations per item for user selection
 *   - Carousel mode: visual consistency across slides via reference images
 *
 * Usage:
 *   node bulk.js batches/my-batch.json [--dry-run] [--concurrency=5]
 *   node bulk.js batches/carousel-batch.json --carousel
 */

import 'dotenv/config';
import pLimit from 'p-limit';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { getTemplate } from './templates/index.js';
import { generateImage } from './ai/generate.js';
import { composite } from './compositor.js';
import { buildPrompt } from './styles/loader.js';

/**
 * Run a batch from a batch JSON file.
 *
 * @param {string} batchPath - Path to batch JSON
 * @param {Object} [options]
 * @param {number} [options.concurrency=3] - Max parallel items
 * @param {boolean} [options.dryRun=false] - Template-only, skip AI
 * @param {number} [options.variations=3] - AI variations per item
 * @param {boolean} [options.carousel=false] - Carousel mode (sequential, with reference images)
 * @returns {Promise<Object>} Progress object
 */
export async function runBatch(batchPath, options = {}) {
  const {
    concurrency = 3,
    dryRun = false,
    variations = 3,
    carousel = false,
  } = options;

  const batch = JSON.parse(readFileSync(batchPath, 'utf-8'));
  const brand = JSON.parse(readFileSync('./config/brand.json', 'utf-8'));

  // Output directory
  const outputDir = join('./generated', batch.batchId);
  mkdirSync(outputDir, { recursive: true });

  // Load or create progress tracker
  const progressPath = join(outputDir, 'progress.json');
  const progress = existsSync(progressPath)
    ? JSON.parse(readFileSync(progressPath, 'utf-8'))
    : { total: batch.items.length, completed: 0, failed: 0, items: {} };

  // Filter to pending items (skip completed, retry failed)
  const pendingItems = batch.items.filter(
    item => !progress.items[item.id]?.status || progress.items[item.id]?.status === 'failed'
  );

  console.log(`Batch: ${batch.batchId}`);
  console.log(`Total: ${batch.items.length} | Pending: ${pendingItems.length} | Variations: ${variations}`);
  console.log(`Concurrency: ${carousel ? 1 : concurrency} | Dry run: ${dryRun} | Carousel: ${carousel}`);
  console.log('---');

  const startTime = Date.now();

  if (carousel) {
    // Carousel mode: process sequentially, pass reference images forward
    await processCarouselBatch(batch.items, pendingItems, brand, outputDir, progress, progressPath, { dryRun, variations });
  } else {
    // Standard mode: process concurrently
    const limit = pLimit(concurrency);

    await Promise.allSettled(
      pendingItems.map(item =>
        limit(async () => {
          const itemStart = Date.now();
          try {
            const outputs = await processItem(item, brand, outputDir, { dryRun, variations });

            progress.items[item.id] = {
              status: 'completed',
              outputs,
              duration: Date.now() - itemStart,
            };
            progress.completed++;
            saveProgress(progressPath, progress);
            console.log(`  [done] ${item.id} (${Date.now() - itemStart}ms)`);
          } catch (error) {
            progress.items[item.id] = {
              status: 'failed',
              error: error.message,
              duration: Date.now() - itemStart,
            };
            progress.failed++;
            saveProgress(progressPath, progress);
            console.error(`  [fail] ${item.id}: ${error.message}`);
          }
        })
      )
    );
  }

  // Summary
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('---');
  console.log(`Done in ${elapsed}s`);
  console.log(`Completed: ${progress.completed} | Failed: ${progress.failed}`);
  console.log(`Output: ${outputDir}/`);

  return progress;
}

/**
 * Process a single batch item across all its platforms.
 */
async function processItem(item, brand, outputDir, { dryRun, variations, referenceImages }) {
  // Resolve style → prompt + model (if style provided)
  let prompt = item.prompt || null;
  let model = item.model || null;
  if (item.style && !prompt) {
    const built = buildPrompt(item.style, item.styleVars || {});
    prompt = built.prompt;
    if (!model) model = built.model;
  }

  const outputs = {};

  for (const [platformName, dims] of Object.entries(item.platforms)) {
    const templateFn = getTemplate(item.template);
    const { pngBuffer: templateBuffer, illustrationZone } = await templateFn(item.data, dims, brand);

    if (!prompt || !illustrationZone || dryRun) {
      // Template-only: no AI
      const finalBuffer = await composite({ templateBuffer, brand, platform: dims });
      const filename = `${item.id}-${platformName}-${dims.width}x${dims.height}.png`;
      writeFileSync(join(outputDir, filename), finalBuffer);
      outputs[platformName] = [filename];
      continue;
    }

    // Generate AI variations (with cache + retry)
    const variationFiles = [];
    for (let v = 0; v < variations; v++) {
      const aiBuffer = await generateWithRetry({ prompt, model, referenceImages });

      const finalBuffer = await composite({
        templateBuffer,
        aiBuffer,
        illustrationZone,
        brand,
        platform: dims,
      });

      const filename = `${item.id}-${platformName}-v${v + 1}-${dims.width}x${dims.height}.png`;
      writeFileSync(join(outputDir, filename), finalBuffer);
      variationFiles.push(filename);
    }

    outputs[platformName] = variationFiles;
  }

  return outputs;
}

/**
 * Process items in carousel mode — sequential, with visual consistency.
 *
 * First item generates normally. Its AI output becomes the reference image
 * for all subsequent items, maintaining consistent style across the carousel.
 */
async function processCarouselBatch(allItems, pendingItems, brand, outputDir, progress, progressPath, { dryRun, variations }) {
  let referenceAiBuffer = null;

  // Check if a previous slide already completed — use its AI output as reference
  for (const item of allItems) {
    if (progress.items[item.id]?.status === 'completed' && progress.items[item.id]?.referenceImage) {
      const refPath = join(outputDir, progress.items[item.id].referenceImage);
      if (existsSync(refPath)) {
        referenceAiBuffer = readFileSync(refPath);
        console.log(`Resuming carousel: using reference from ${item.id}`);
        break;
      }
    }
  }

  for (const item of pendingItems) {
    const itemStart = Date.now();
    const slideIndex = allItems.indexOf(item);
    console.log(`\n--- Slide ${slideIndex + 1}/${allItems.length}: ${item.id} ---`);

    try {
      // For carousel: pass reference images for consistency
      const referenceImages = (referenceAiBuffer && slideIndex > 0)
        ? [referenceAiBuffer]
        : undefined;

      // Augment prompt with consistency instruction
      let augmentedItem = item;
      if (referenceImages && item.prompt) {
        augmentedItem = {
          ...item,
          prompt: item.prompt +
            '\n\nIMPORTANT: Maintain visual consistency with the reference image — ' +
            'same illustration style, same color palette, same character design, same line weight.',
        };
      }

      const outputs = await processItem(augmentedItem, brand, outputDir, {
        dryRun,
        variations,
        referenceImages,
      });

      // Save the first AI buffer as reference for subsequent slides
      if (slideIndex === 0 && !referenceAiBuffer) {
        // Re-generate the raw AI buffer for reference (without template composite)
        let prompt = item.prompt || null;
        let model = item.model || null;
        if (item.style && !prompt) {
          const built = buildPrompt(item.style, item.styleVars || {});
          prompt = built.prompt;
          if (!model) model = built.model;
        }
        if (prompt) {
          referenceAiBuffer = await generateWithRetry({ prompt, model });
          const refFilename = `${item.id}-reference-ai.png`;
          writeFileSync(join(outputDir, refFilename), referenceAiBuffer);
          progress.items[item.id] = {
            status: 'completed',
            outputs,
            referenceImage: refFilename,
            duration: Date.now() - itemStart,
          };
        }
      } else {
        progress.items[item.id] = {
          status: 'completed',
          outputs,
          duration: Date.now() - itemStart,
        };
      }

      progress.completed++;
      saveProgress(progressPath, progress);
      console.log(`  [done] ${item.id} (${Date.now() - itemStart}ms)`);
    } catch (error) {
      progress.items[item.id] = {
        status: 'failed',
        error: error.message,
        duration: Date.now() - itemStart,
      };
      progress.failed++;
      saveProgress(progressPath, progress);
      console.error(`  [fail] ${item.id}: ${error.message}`);
    }
  }
}

/**
 * Generate AI image with exponential backoff retry.
 */
async function generateWithRetry({ prompt, model, referenceImages }, maxRetries = 5) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await generateImage({ prompt, model, referenceImages });
    } catch (error) {
      const status = error.status || error.httpCode;
      const isRetryable =
        status === 429 || status === 503 || status === 500 ||
        error.code === 'ETIMEDOUT';

      if (!isRetryable || attempt === maxRetries) throw error;

      const delay = Math.pow(2, attempt) * 1000 + Math.random() * 1000;
      console.log(`    Retry ${attempt + 1}/${maxRetries} in ${Math.round(delay)}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

function saveProgress(path, progress) {
  writeFileSync(path, JSON.stringify(progress, null, 2));
}

// --- CLI entry point ---
if (process.argv[1]?.includes('bulk.js')) {
  const batchPath = process.argv[2];
  const dryRun = process.argv.includes('--dry-run');
  const carousel = process.argv.includes('--carousel');
  const concurrencyArg = process.argv.find(a => a.startsWith('--concurrency='));
  const concurrency = concurrencyArg ? parseInt(concurrencyArg.split('=')[1], 10) : 3;
  const variationsArg = process.argv.find(a => a.startsWith('--variations='));
  const variations = variationsArg ? parseInt(variationsArg.split('=')[1], 10) : 3;

  if (!batchPath) {
    console.log('Usage: node bulk.js <batch.json> [--dry-run] [--concurrency=N] [--variations=N] [--carousel]');
    console.log('');
    console.log('Options:');
    console.log('  --dry-run          Template-only rendering, skip AI generation');
    console.log('  --concurrency=N    Max parallel items (default: 3)');
    console.log('  --variations=N     AI variations per item (default: 3)');
    console.log('  --carousel         Carousel mode: sequential processing with visual consistency');
    console.log('');
    console.log('Examples:');
    console.log('  node bulk.js batches/test-batch.json');
    console.log('  node bulk.js batches/test-batch.json --dry-run');
    console.log('  node bulk.js batches/carousel-batch.json --carousel --variations=1');
    process.exit(1);
  }

  runBatch(batchPath, { concurrency, dryRun, variations, carousel }).catch(err => {
    console.error('Batch failed:', err);
    process.exit(1);
  });
}
