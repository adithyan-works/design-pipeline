/**
 * Gemini Adapter
 *
 * Generates images using Google's Gemini models via @google/genai SDK.
 * Default model: gemini-3-pro-image-preview (user's quality bar).
 *
 * Supports:
 *   - Text-to-image generation
 *   - Reference image guidance (send reference images alongside prompt)
 *   - Image editing / inpainting (send image + feedback for targeted edits)
 */

import { GoogleGenAI } from '@google/genai';

const DEFAULT_MODEL = 'gemini-3-pro-image-preview';

export class GeminiAdapter {
  constructor(apiKey) {
    if (!apiKey) throw new Error('GEMINI_API_KEY is required');
    this.ai = new GoogleGenAI({ apiKey });
  }

  /**
   * Generate an image from a text prompt, optionally guided by reference images.
   *
   * @param {Object} params
   * @param {string} params.prompt - Text prompt
   * @param {string} [params.model] - Model ID override
   * @param {Buffer[]} [params.referenceImages] - Reference images for style/composition guidance
   * @returns {Promise<Buffer>} PNG image buffer
   */
  async generate({ prompt, model, referenceImages }) {
    const modelId = model || DEFAULT_MODEL;

    // Build contents: text + optional reference images
    const contents = [];

    if (referenceImages?.length) {
      contents.push({ text: prompt });
      for (const refImg of referenceImages) {
        contents.push({
          inlineData: {
            mimeType: 'image/png',
            data: refImg.toString('base64'),
          },
        });
      }
    }

    const response = await this.ai.models.generateContent({
      model: modelId,
      contents: referenceImages?.length ? contents : prompt,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    return this._extractImage(response);
  }

  /**
   * Edit/refine an existing image using multi-turn chat.
   * Sends the image back with feedback text to get a refined version.
   * Supports targeted region editing by describing the area to change.
   *
   * @param {Object} params
   * @param {Buffer} params.imageBuffer - Existing image to refine
   * @param {string} params.feedback - What to change (can describe specific regions)
   * @param {string} [params.model] - Model ID override
   * @param {Buffer} [params.maskBuffer] - Optional mask image (white = edit, black = keep)
   * @returns {Promise<Buffer>} Refined PNG image buffer
   */
  async refine({ imageBuffer, feedback, model, maskBuffer }) {
    const modelId = model || DEFAULT_MODEL;

    const contents = [
      { text: feedback },
      {
        inlineData: {
          mimeType: 'image/png',
          data: imageBuffer.toString('base64'),
        },
      },
    ];

    // If a mask is provided, include it as additional context
    if (maskBuffer) {
      contents.push({
        text: 'The following mask indicates the region to edit (white = edit area, black = preserve):',
      });
      contents.push({
        inlineData: {
          mimeType: 'image/png',
          data: maskBuffer.toString('base64'),
        },
      });
    }

    const response = await this.ai.models.generateContent({
      model: modelId,
      contents,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    return this._extractImage(response);
  }

  /**
   * Extract PNG buffer from Gemini response.
   */
  _extractImage(response) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return Buffer.from(part.inlineData.data, 'base64');
      }
    }
    throw new Error('Gemini response contained no image data');
  }
}
