/**
 * Sharp Compositor
 *
 * Composites template layers + AI illustration + logo into final images.
 * Handles resizing AI output to fit illustration zones.
 *
 * Usage:
 *   import { composite } from './compositor.js';
 *   const finalBuffer = await composite({ templateBuffer, aiBuffer, illustrationZone, brand, platform });
 */

import sharp from 'sharp';
import { readFileSync } from 'fs';

/**
 * Composite template + AI illustration + logo into final image buffer.
 *
 * @param {Object} params
 * @param {Buffer} params.templateBuffer - PNG from Satori template
 * @param {Buffer|null} params.aiBuffer - PNG from AI generation (null = template-only)
 * @param {Object|null} params.illustrationZone - { top, left, width, height }
 * @param {Object} [params.brand] - Brand config (for logo overlay)
 * @param {Object} params.platform - { width, height }
 * @returns {Promise<Buffer>} Final composited PNG buffer
 */
export async function composite({
  templateBuffer,
  aiBuffer = null,
  illustrationZone = null,
  brand = null,
  platform,
}) {
  const layers = [];

  // Layer 1: AI illustration — resized to fit the illustration zone
  if (aiBuffer && illustrationZone) {
    const resizedAi = await sharp(aiBuffer)
      .resize(illustrationZone.width, illustrationZone.height, {
        fit: 'cover',
        position: 'centre',
      })
      .toBuffer();

    layers.push({
      input: resizedAi,
      top: illustrationZone.top,
      left: illustrationZone.left,
    });
  }

  // Layer 2: Logo overlay (zone-aware — never placed on top of illustration)
  if (brand?.logo?.path) {
    try {
      const logoLayer = await createLogoLayer(brand, platform, illustrationZone);
      if (logoLayer) layers.push(logoLayer);
    } catch (e) {
      console.warn(`  Logo overlay skipped: ${e.message}`);
    }
  }

  // Build pipeline
  let pipeline = sharp(templateBuffer);

  if (layers.length > 0) {
    pipeline = pipeline.composite(layers);
  }

  return pipeline.png({ compressionLevel: 6 }).toBuffer();
}

/**
 * Create a positioned logo layer from brand config.
 * Zone-aware: if the preferred position overlaps the illustration zone,
 * automatically picks the best non-overlapping corner.
 */
async function createLogoLayer(brand, platform, illustrationZone) {
  const { logo } = brand;
  const logoBuffer = readFileSync(logo.path);

  const logoWidth = Math.round(platform.width * ((logo.widthPercent || 12) / 100));

  const resizedLogo = await sharp(logoBuffer)
    .resize(logoWidth, null, { fit: 'inside' })
    .toBuffer();

  const metadata = await sharp(resizedLogo).metadata();
  const lw = metadata.width;
  const lh = metadata.height;
  const padding = logo.padding || 24;

  const allPositions = {
    'top-left': { top: padding, left: padding },
    'top-right': { top: padding, left: platform.width - lw - padding },
    'bottom-left': { top: platform.height - lh - padding, left: padding },
    'bottom-right': { top: platform.height - lh - padding, left: platform.width - lw - padding },
  };

  const preferred = logo.position || 'top-right';

  // Check if a position overlaps the illustration zone
  function overlapsZone(pos) {
    if (!illustrationZone) return false;
    const logoRight = pos.left + lw;
    const logoBottom = pos.top + lh;
    const zoneRight = illustrationZone.left + illustrationZone.width;
    const zoneBottom = illustrationZone.top + illustrationZone.height;
    return (
      pos.left < zoneRight &&
      logoRight > illustrationZone.left &&
      pos.top < zoneBottom &&
      logoBottom > illustrationZone.top
    );
  }

  // Use preferred position if it doesn't overlap, otherwise find a clear corner
  let pos = allPositions[preferred];
  if (overlapsZone(pos)) {
    // Priority: top-left > bottom-left > bottom-right > top-right
    const fallbackOrder = ['top-left', 'bottom-left', 'bottom-right', 'top-right']
      .filter(p => p !== preferred);
    for (const candidate of fallbackOrder) {
      if (!overlapsZone(allPositions[candidate])) {
        pos = allPositions[candidate];
        break;
      }
    }
  }

  return { input: resizedLogo, top: pos.top, left: pos.left };
}
