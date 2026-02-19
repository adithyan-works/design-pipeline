/**
 * Refine CLI
 *
 * Iteratively refine a previously generated image by sending it back to the AI
 * with text feedback. Produces a new version without regenerating from scratch.
 *
 * Usage:
 *   node refine.js <image-path> "feedback text" [options]
 *
 * Examples:
 *   node refine.js generated/hero-v1.png "Make the background warmer, add more plants"
 *   node refine.js generated/hero-v1.png "Remove the laptop from the desk" --model gemini
 *   node refine.js generated/hero-v1.png "Change the person's shirt to blue" --output refined-hero.png
 *
 * The refined image is saved alongside the original with a '-refined' suffix,
 * or to a custom path with --output.
 */

import 'dotenv/config';
import { readFileSync, writeFileSync } from 'fs';
import { basename, dirname, extname, join } from 'path';
import { refineImage } from './ai/generate.js';

async function main() {
  const args = process.argv.slice(2);

  if (args.length < 2 || args[0] === '--help') {
    console.log('Usage: node refine.js <image-path> "feedback" [options]');
    console.log('');
    console.log('Options:');
    console.log('  --model <name>     AI model (default: gemini)');
    console.log('  --output <path>    Output path (default: <input>-refined.png)');
    console.log('  --mask <path>      Mask image for region edits (white=edit, black=keep)');
    console.log('');
    console.log('Examples:');
    console.log('  node refine.js generated/hero-v1.png "Make the background warmer"');
    console.log('  node refine.js generated/hero-v1.png "Remove laptop" --mask masks/laptop-area.png');
    process.exit(0);
  }

  const imagePath = args[0];
  const feedback = args[1];

  // Parse options
  let model;
  let outputPath;
  let maskPath;
  for (let i = 2; i < args.length; i++) {
    if (args[i] === '--model' && args[i + 1]) { model = args[++i]; }
    else if (args[i] === '--output' && args[i + 1]) { outputPath = args[++i]; }
    else if (args[i] === '--mask' && args[i + 1]) { maskPath = args[++i]; }
  }

  // Default output path: input-refined.png
  if (!outputPath) {
    const dir = dirname(imagePath);
    const ext = extname(imagePath);
    const name = basename(imagePath, ext);
    outputPath = join(dir, `${name}-refined${ext}`);
  }

  console.log(`Input:    ${imagePath}`);
  console.log(`Feedback: "${feedback}"`);
  console.log(`Model:    ${model || 'gemini'}`);
  if (maskPath) console.log(`Mask:     ${maskPath}`);
  console.log(`Output:   ${outputPath}`);
  console.log('---');

  const imageBuffer = readFileSync(imagePath);
  const maskBuffer = maskPath ? readFileSync(maskPath) : undefined;

  const refined = await refineImage({
    imageBuffer,
    feedback,
    model,
    maskBuffer,
  });

  writeFileSync(outputPath, refined);
  console.log(`Saved: ${outputPath} (${(refined.length / 1024).toFixed(0)} KB)`);
}

main().catch(err => {
  console.error('Refine failed:', err.message);
  process.exit(1);
});
