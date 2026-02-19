/**
 * Model-Agnostic AI Image Generation
 *
 * Unified interface for generating images across different AI models.
 * Supports: Gemini (default), FLUX (ControlNet).
 *
 * Usage:
 *   import { generateImage, refineImage, generateWithControl } from './generate.js';
 *
 *   // Basic generation
 *   const buffer = await generateImage({ prompt: '...', model: 'gemini' });
 *
 *   // With reference images (style guidance)
 *   const buffer = await generateImage({
 *     prompt: '...',
 *     model: 'gemini',
 *     referenceImages: [refBuffer],
 *   });
 *
 *   // ControlNet (FLUX only)
 *   const buffer = await generateWithControl({
 *     prompt: '...',
 *     controlImage: sketchBuffer,
 *     controlType: 'canny',
 *     strength: 0.7,
 *   });
 */

import { GeminiAdapter } from './gemini.js';

let adapters = {};

/**
 * Resolve an adapter by model name. Async to support dynamic imports
 * (e.g. FLUX adapter is only loaded when needed, so missing @fal-ai/client
 * doesn't break the default Gemini path).
 */
async function resolveAdapter(model) {
  const name = model || 'gemini';

  if (!adapters[name]) {
    switch (name) {
      case 'gemini':
        adapters[name] = new GeminiAdapter(process.env.GEMINI_API_KEY);
        break;
      case 'flux': {
        const { FluxAdapter } = await import('./flux.js');
        adapters[name] = new FluxAdapter(process.env.FAL_KEY);
        break;
      }
      default:
        throw new Error(`Unknown AI model: ${name}. Available: gemini, flux`);
    }
  }

  return adapters[name];
}

/**
 * Generate an image from a text prompt.
 *
 * @param {Object} params
 * @param {string} params.prompt - Text prompt describing the illustration
 * @param {string} [params.model='gemini'] - Which AI model to use
 * @param {string} [params.modelId] - Specific model ID override
 * @param {Buffer[]} [params.referenceImages] - Reference images for style/composition guidance
 * @returns {Promise<Buffer>} PNG image buffer
 */
export async function generateImage({ prompt, model, modelId, referenceImages }) {
  const adapter = await resolveAdapter(model);
  const buffer = await adapter.generate({ prompt, model: modelId, referenceImages });

  const refNote = referenceImages?.length ? ` +${referenceImages.length} ref` : '';
  console.log(`  AI generated: ${(buffer.length / 1024).toFixed(0)} KB [${model || 'gemini'}${refNote}]`);
  return buffer;
}

/**
 * Generate multiple variations of the same prompt.
 * Gemini has no seed parameter — same prompt naturally produces different outputs.
 *
 * @param {Object} params
 * @param {string} params.prompt - Text prompt
 * @param {number} [params.count=3] - Number of variations
 * @param {string} [params.model='gemini'] - Which AI model to use
 * @param {string} [params.modelId] - Specific model ID override
 * @param {Buffer[]} [params.referenceImages] - Reference images for style guidance
 * @returns {Promise<Buffer[]>} Array of PNG image buffers
 */
export async function generateVariations({ prompt, count = 3, model, modelId, referenceImages }) {
  const buffers = [];

  for (let i = 0; i < count; i++) {
    console.log(`  Generating variation ${i + 1}/${count}...`);
    const buffer = await generateImage({ prompt, model, modelId, referenceImages });
    buffers.push(buffer);
  }

  return buffers;
}

/**
 * Refine an existing image with feedback.
 *
 * @param {Object} params
 * @param {Buffer} params.imageBuffer - Existing image to refine
 * @param {string} params.feedback - What to change (can describe specific regions)
 * @param {string} [params.model='gemini'] - Which AI model to use
 * @param {string} [params.modelId] - Specific model ID override
 * @param {Buffer} [params.maskBuffer] - Optional mask for region-specific edits
 * @returns {Promise<Buffer>} Refined PNG image buffer
 */
export async function refineImage({ imageBuffer, feedback, model, modelId, maskBuffer }) {
  const adapter = await resolveAdapter(model);
  const buffer = await adapter.refine({ imageBuffer, feedback, model: modelId, maskBuffer });

  console.log(`  AI refined: ${(buffer.length / 1024).toFixed(0)} KB [${model || 'gemini'}]`);
  return buffer;
}

/**
 * Generate an image guided by a control image (ControlNet).
 * Currently only supported by FLUX adapter.
 *
 * @param {Object} params
 * @param {string} params.prompt - Text prompt
 * @param {Buffer} params.controlImage - Control image (sketch, edge map, depth map)
 * @param {string} [params.controlType='canny'] - Type: 'canny', 'depth', 'pose', 'tile'
 * @param {number} [params.strength=0.7] - Control strength (0-1)
 * @param {string} [params.model='flux'] - AI model (must support ControlNet)
 * @param {string} [params.modelId] - Specific model ID override
 * @returns {Promise<Buffer>} PNG image buffer
 */
export async function generateWithControl({
  prompt,
  controlImage,
  controlType = 'canny',
  strength = 0.7,
  model = 'flux',
  modelId,
}) {
  const adapter = await resolveAdapter(model);

  if (!adapter.generateWithControl) {
    throw new Error(`Model '${model}' does not support ControlNet. Use 'flux' instead.`);
  }

  const buffer = await adapter.generateWithControl({
    prompt,
    controlImage,
    controlType,
    strength,
    model: modelId,
  });

  console.log(`  AI ControlNet: ${(buffer.length / 1024).toFixed(0)} KB [${model}] (${controlType}, strength=${strength})`);
  return buffer;
}
