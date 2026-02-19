/**
 * Design Pipeline
 *
 * End-to-end: template → AI illustration → Sharp composite → final image.
 *
 * Usage:
 *   import { render, renderWithVariations, refineRendered, renderCarousel } from './pipeline.js';
 *
 *   // With raw prompt
 *   const buffer = await render({
 *     template: 'stat-card',
 *     data: { stat: '552', headline: 'apps analyzed' },
 *     prompt: 'flat editorial illustration of person analyzing data on a screen',
 *     platform: { width: 1200, height: 627 },
 *     brand,
 *   });
 *
 *   // With style (auto-builds prompt + selects model)
 *   const buffer = await render({
 *     template: 'stat-card',
 *     data: { stat: '552', headline: 'apps analyzed' },
 *     style: 'stitchflow-editorial',
 *     styleVars: { subject: 'person analyzing data on a screen' },
 *     platform: { width: 1200, height: 627 },
 *     brand,
 *   });
 *
 *   // Refine a generated image
 *   const refined = await refineRendered({
 *     imagePath: './generated/stat-card-v1.png',
 *     feedback: 'Make the background warmer and add more plants',
 *     template: 'stat-card', data, platform, brand,
 *   });
 *
 *   // Carousel with visual consistency
 *   const slides = await renderCarousel({
 *     template: 'carousel-slide',
 *     slides: [
 *       { data: { ... }, styleVars: { subject: '...' } },
 *       { data: { ... }, styleVars: { subject: '...' } },
 *     ],
 *     style: 'stitchflow-editorial',
 *     platform: { width: 1080, height: 1080 },
 *     brand,
 *   });
 */

import { getTemplate } from './templates/index.js';
import { generateImage, generateVariations, refineImage, generateWithControl } from './ai/generate.js';
import { composite } from './compositor.js';
import { buildPrompt } from './styles/loader.js';

/**
 * Render a single final image: template + AI illustration + logo.
 *
 * @param {Object} params
 * @param {string} params.template - Template name (e.g. 'stat-card')
 * @param {Object} params.data - Template data
 * @param {string} [params.prompt] - AI illustration prompt (null = template-only)
 * @param {string} [params.style] - Style name (e.g. 'stitchflow-editorial') — auto-builds prompt + selects model
 * @param {Object} [params.styleVars] - Scene variables for the style prompt template
 * @param {Object} params.platform - { width, height }
 * @param {Object} params.brand - Brand config from brand.json
 * @param {string} [params.model] - AI model name override ('gemini', 'flux', etc.)
 * @param {string} [params.modelId] - Specific model ID override
 * @param {Buffer[]} [params.referenceImages] - Reference images for style guidance
 * @returns {Promise<Buffer>} Final composited PNG buffer
 */
export async function render({
  template,
  data,
  prompt = null,
  style = null,
  styleVars = {},
  platform,
  brand,
  model,
  modelId,
  referenceImages,
}) {
  // Resolve style → prompt + model (if style provided)
  if (style && !prompt) {
    const built = buildPrompt(style, styleVars);
    prompt = built.prompt;
    if (!model) model = built.model;
    console.log(`Using style: ${style} → model: ${model}`);
  }

  // Step 1: Render template
  console.log(`Rendering template: ${template} (${platform.width}x${platform.height})`);
  const templateFn = getTemplate(template);
  const { pngBuffer: templateBuffer, illustrationZone } = await templateFn(data, platform, brand);

  // Step 2: Generate AI illustration (if prompt provided and template has illustration zone)
  let aiBuffer = null;
  if (prompt && illustrationZone) {
    console.log(`Generating AI illustration...`);
    aiBuffer = await generateImage({ prompt, model, modelId, referenceImages });
  } else if (prompt && !illustrationZone) {
    console.log(`  Skipping AI: template has no illustration zone`);
  }

  // Step 3: Composite layers
  console.log(`Compositing...`);
  const finalBuffer = await composite({
    templateBuffer,
    aiBuffer,
    illustrationZone,
    brand,
    platform,
  });

  console.log(`Done: ${(finalBuffer.length / 1024).toFixed(0)} KB`);
  return finalBuffer;
}

/**
 * Render multiple variations (same prompt, different AI outputs).
 *
 * @param {Object} params - Same as render(), plus:
 * @param {number} [params.variations=3] - Number of AI variations to generate
 * @returns {Promise<Buffer[]>} Array of final composited PNG buffers
 */
export async function renderWithVariations({
  template,
  data,
  prompt = null,
  style = null,
  styleVars = {},
  platform,
  brand,
  model,
  modelId,
  referenceImages,
  variations = 3,
}) {
  // Resolve style → prompt + model
  if (style && !prompt) {
    const built = buildPrompt(style, styleVars);
    prompt = built.prompt;
    if (!model) model = built.model;
    console.log(`Using style: ${style} → model: ${model}`);
  }

  // Step 1: Render template once
  console.log(`Rendering template: ${template} (${platform.width}x${platform.height})`);
  const templateFn = getTemplate(template);
  const { pngBuffer: templateBuffer, illustrationZone } = await templateFn(data, platform, brand);

  // If no AI prompt or no illustration zone, return single template-only image
  if (!prompt || !illustrationZone) {
    const finalBuffer = await composite({
      templateBuffer,
      brand,
      platform,
    });
    return [finalBuffer];
  }

  // Step 2: Generate AI variations
  console.log(`Generating ${variations} AI variations...`);
  const aiBuffers = await generateVariations({ prompt, count: variations, model, modelId, referenceImages });

  // Step 3: Composite each variation
  console.log(`Compositing ${variations} variations...`);
  const results = [];
  for (let i = 0; i < aiBuffers.length; i++) {
    const finalBuffer = await composite({
      templateBuffer,
      aiBuffer: aiBuffers[i],
      illustrationZone,
      brand,
      platform,
    });
    results.push(finalBuffer);
    console.log(`  Variation ${i + 1}: ${(finalBuffer.length / 1024).toFixed(0)} KB`);
  }

  return results;
}

/**
 * Refine a previously generated image.
 * Takes an existing composited image, extracts the AI illustration region,
 * sends it to the AI with feedback, and re-composites.
 *
 * @param {Object} params
 * @param {Buffer} params.imageBuffer - Previously generated full image buffer
 * @param {string} params.feedback - What to change (e.g. "make background warmer", "remove the laptop")
 * @param {string} params.template - Template name (to re-render the template layer)
 * @param {Object} params.data - Template data
 * @param {Object} params.platform - { width, height }
 * @param {Object} params.brand - Brand config
 * @param {string} [params.model] - AI model override
 * @param {string} [params.modelId] - Specific model ID override
 * @param {Buffer} [params.maskBuffer] - Optional mask for region-specific edits
 * @returns {Promise<Buffer>} Refined composited PNG buffer
 */
export async function refineRendered({
  imageBuffer,
  feedback,
  template,
  data,
  platform,
  brand,
  model,
  modelId,
  maskBuffer,
}) {
  console.log(`Refining image with feedback: "${feedback}"`);

  // Step 1: Send the full image to AI for refinement
  const refinedAi = await refineImage({
    imageBuffer,
    feedback,
    model,
    modelId,
    maskBuffer,
  });

  // Step 2: Re-render the template layer (clean, without old AI)
  const templateFn = getTemplate(template);
  const { pngBuffer: templateBuffer, illustrationZone } = await templateFn(data, platform, brand);

  // Step 3: Re-composite with the refined AI output
  const finalBuffer = await composite({
    templateBuffer,
    aiBuffer: refinedAi,
    illustrationZone,
    brand,
    platform,
  });

  console.log(`Refined: ${(finalBuffer.length / 1024).toFixed(0)} KB`);
  return finalBuffer;
}

/**
 * Render a carousel with visual consistency across slides.
 *
 * The first slide generates an AI illustration normally. Subsequent slides
 * use the first slide's illustration as a reference image so the AI
 * maintains consistent style, palette, and character appearance.
 *
 * @param {Object} params
 * @param {string} params.template - Template name (typically 'carousel-slide')
 * @param {Object[]} params.slides - Array of slide configs: { data, prompt?, styleVars? }
 * @param {string} [params.style] - Style name for all slides
 * @param {Object} params.platform - { width, height }
 * @param {Object} params.brand - Brand config
 * @param {string} [params.model] - AI model override
 * @param {string} [params.modelId] - Specific model ID override
 * @returns {Promise<Buffer[]>} Array of final composited PNG buffers (one per slide)
 */
export async function renderCarousel({
  template,
  slides,
  style = null,
  platform,
  brand,
  model,
  modelId,
}) {
  console.log(`Rendering carousel: ${slides.length} slides (${platform.width}x${platform.height})`);

  const results = [];
  let referenceAiBuffer = null; // First slide's AI output becomes the reference

  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i];
    console.log(`\n--- Slide ${i + 1}/${slides.length} ---`);

    // Resolve prompt from style or slide-level override
    let prompt = slide.prompt || null;
    let slideModel = model;
    if (style && !prompt) {
      const built = buildPrompt(style, slide.styleVars || {});
      prompt = built.prompt;
      if (!slideModel) slideModel = built.model;
    }

    // Render template
    const templateFn = getTemplate(template);
    const { pngBuffer: templateBuffer, illustrationZone } = await templateFn(slide.data, platform, brand);

    let aiBuffer = null;
    if (prompt && illustrationZone) {
      if (i === 0) {
        // First slide: generate normally
        console.log(`Generating AI illustration (anchor slide)...`);
        aiBuffer = await generateImage({ prompt, model: slideModel, modelId });
        referenceAiBuffer = aiBuffer;
      } else {
        // Subsequent slides: use first slide's AI as reference for consistency
        console.log(`Generating AI illustration (with reference from slide 1)...`);
        const consistencyPrompt = prompt +
          '\n\nIMPORTANT: Maintain visual consistency with the reference image — ' +
          'same illustration style, same color palette, same character design, same line weight.';
        aiBuffer = await generateImage({
          prompt: consistencyPrompt,
          model: slideModel,
          modelId,
          referenceImages: [referenceAiBuffer],
        });
      }
    }

    // Composite
    const finalBuffer = await composite({
      templateBuffer,
      aiBuffer,
      illustrationZone,
      brand,
      platform,
    });

    results.push(finalBuffer);
    console.log(`Slide ${i + 1}: ${(finalBuffer.length / 1024).toFixed(0)} KB`);
  }

  console.log(`\nCarousel done: ${results.length} slides`);
  return results;
}

/**
 * Render an image using ControlNet guidance.
 * Takes a sketch/edge map as structural guidance + a text prompt for style.
 *
 * @param {Object} params
 * @param {string} params.template - Template name
 * @param {Object} params.data - Template data
 * @param {Buffer} params.controlImage - Control image (sketch, edge map, depth map)
 * @param {string} params.prompt - Text prompt for style/content
 * @param {string} [params.controlType='canny'] - 'canny', 'depth', 'pose', 'tile'
 * @param {number} [params.strength=0.7] - Control strength (0-1)
 * @param {Object} params.platform - { width, height }
 * @param {Object} params.brand - Brand config
 * @param {string} [params.model='flux'] - AI model (must support ControlNet)
 * @param {string} [params.modelId] - Specific model ID override
 * @returns {Promise<Buffer>} Final composited PNG buffer
 */
export async function renderWithControl({
  template,
  data,
  controlImage,
  prompt,
  controlType = 'canny',
  strength = 0.7,
  platform,
  brand,
  model = 'flux',
  modelId,
}) {
  console.log(`Rendering with ControlNet: ${controlType} (strength=${strength})`);

  // Step 1: Render template
  const templateFn = getTemplate(template);
  const { pngBuffer: templateBuffer, illustrationZone } = await templateFn(data, platform, brand);

  // Step 2: Generate with ControlNet
  let aiBuffer = null;
  if (prompt && illustrationZone) {
    aiBuffer = await generateWithControl({
      prompt,
      controlImage,
      controlType,
      strength,
      model,
      modelId,
    });
  }

  // Step 3: Composite
  const finalBuffer = await composite({
    templateBuffer,
    aiBuffer,
    illustrationZone,
    brand,
    platform,
  });

  console.log(`Done (ControlNet): ${(finalBuffer.length / 1024).toFixed(0)} KB`);
  return finalBuffer;
}
