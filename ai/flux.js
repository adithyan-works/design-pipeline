/**
 * FLUX Adapter (via fal.ai)
 *
 * Generates images using FLUX models through fal.ai's serverless API.
 * Primary use: ControlNet-guided generation (sketch/edge → illustration).
 *
 * Models:
 *   - fal-ai/flux/dev — Standard text-to-image
 *   - fal-ai/flux/dev/image-to-image — Image-to-image transformation
 *   - fal-ai/flux-controlnet-union — ControlNet (canny, depth, pose, etc.)
 *
 * Requires: FAL_KEY in .env
 */

import { createFalClient } from '@fal-ai/client';

const MODELS = {
  text2img: 'fal-ai/flux/dev',
  img2img: 'fal-ai/flux/dev/image-to-image',
  controlnet: 'fal-ai/flux-controlnet-union',
};

export class FluxAdapter {
  constructor(apiKey) {
    if (!apiKey) throw new Error('FAL_KEY is required for FLUX adapter');
    this.fal = createFalClient({ credentials: apiKey });
  }

  /**
   * Generate an image from a text prompt.
   *
   * @param {Object} params
   * @param {string} params.prompt - Text prompt
   * @param {string} [params.model] - Model ID override
   * @param {Buffer[]} [params.referenceImages] - Reference images (used as image-to-image input)
   * @returns {Promise<Buffer>} PNG image buffer
   */
  async generate({ prompt, model, referenceImages }) {
    // If reference images provided, use image-to-image
    if (referenceImages?.length) {
      return this._img2img({ prompt, referenceImage: referenceImages[0], model });
    }

    const modelId = model || MODELS.text2img;

    const result = await this.fal.subscribe(modelId, {
      input: {
        prompt,
        image_size: 'landscape_16_9',
        num_images: 1,
      },
    });

    return this._downloadImage(result.data.images[0].url);
  }

  /**
   * Image-to-image transformation.
   */
  async _img2img({ prompt, referenceImage, model }) {
    const modelId = model || MODELS.img2img;
    const imageUrl = await this._uploadImage(referenceImage);

    const result = await this.fal.subscribe(modelId, {
      input: {
        prompt,
        image_url: imageUrl,
        strength: 0.7,
        num_images: 1,
      },
    });

    return this._downloadImage(result.data.images[0].url);
  }

  /**
   * Generate with ControlNet guidance.
   * Accepts a control image (sketch, edge map, depth map) and generates
   * an illustration that follows its structure.
   *
   * @param {Object} params
   * @param {string} params.prompt - Text prompt
   * @param {Buffer} params.controlImage - Control image buffer (sketch/edge/depth)
   * @param {string} [params.controlType='canny'] - Control type: 'canny', 'depth', 'pose', 'tile'
   * @param {number} [params.strength=0.7] - How strongly to follow the control image (0-1)
   * @param {string} [params.model] - Model ID override
   * @returns {Promise<Buffer>} PNG image buffer
   */
  async generateWithControl({ prompt, controlImage, controlType = 'canny', strength = 0.7, model }) {
    const modelId = model || MODELS.controlnet;
    const controlUrl = await this._uploadImage(controlImage);

    const result = await this.fal.subscribe(modelId, {
      input: {
        prompt,
        control_image_url: controlUrl,
        controlnet_conditioning_scale: strength,
        control_mode: controlType,
        image_size: 'landscape_16_9',
        num_images: 1,
      },
    });

    return this._downloadImage(result.data.images[0].url);
  }

  /**
   * Refine an existing image with feedback.
   * Uses image-to-image with the feedback as the prompt.
   */
  async refine({ imageBuffer, feedback, model }) {
    return this._img2img({
      prompt: feedback,
      referenceImage: imageBuffer,
      model,
    });
  }

  /**
   * Upload an image buffer to fal.ai storage for use in API calls.
   */
  async _uploadImage(buffer) {
    const blob = new Blob([buffer], { type: 'image/png' });
    const url = await this.fal.storage.upload(blob);
    return url;
  }

  /**
   * Download an image from a URL and return as Buffer.
   */
  async _downloadImage(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to download image: ${response.status}`);
    return Buffer.from(await response.arrayBuffer());
  }
}
