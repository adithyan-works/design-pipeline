/**
 * Style Loader
 *
 * Reads style definitions from registry.json and builds complete prompts.
 * Each style specifies its recommended AI model and prompt format.
 *
 * Usage:
 *   import { getStyle, buildPrompt, listStyles } from './styles/loader.js';
 *
 *   const style = getStyle('stitchflow-editorial');
 *   const prompt = buildPrompt('stitchflow-editorial', {
 *     subject: 'an IT admin discovering shadow IT apps',
 *     scene: 'Person at desk with multiple browser tabs open, each showing a different app logo.',
 *   });
 */

import { readFileSync } from 'fs';

let registry = null;

function loadRegistry() {
  if (registry) return registry;
  registry = JSON.parse(readFileSync('./styles/registry.json', 'utf-8'));
  return registry;
}

/**
 * Get a style config by name.
 *
 * @param {string} name - Style name (e.g. 'stitchflow-editorial')
 * @returns {Object} Style config
 */
export function getStyle(name) {
  const styles = loadRegistry();
  const style = styles[name];
  if (!style) {
    throw new Error(`Unknown style: ${name}. Available: ${Object.keys(styles).join(', ')}`);
  }
  return style;
}

/**
 * List all available style names.
 *
 * @returns {string[]}
 */
export function listStyles() {
  return Object.keys(loadRegistry());
}

/**
 * Build a complete prompt from a style + scene variables.
 *
 * For text-format styles (stitchflow-editorial):
 *   buildPrompt('stitchflow-editorial', {
 *     subject: 'an IT admin discovering shadow IT',
 *     scene: 'Person at desk with browser tabs showing unknown apps.',
 *     composition: 'centered single scene',
 *     mood: 'concerned but professional',
 *   })
 *
 * For JSON-format styles (colorful-smooth):
 *   buildPrompt('colorful-smooth', {
 *     overview: 'A bright editorial illustration of an office...',
 *     scene: { setting: 'modern office', props: ['desks', 'monitors'] },
 *     characters: { count: '3-5', activities: ['typing', 'discussing'] },
 *     composition: { framing: 'wide office scene', depth_layers: ['foreground desks', 'background windows'] },
 *     colors: ['soft blue #72a5cf', 'emerald #618d57'],
 *   })
 *
 * @param {string} styleName - Style name
 * @param {Object} vars - Scene-specific variables
 * @returns {{ prompt: string, model: string }} Built prompt + recommended model
 */
export function buildPrompt(styleName, vars) {
  const style = getStyle(styleName);

  if (style.promptFormat === 'text') {
    return {
      prompt: buildTextPrompt(style, vars),
      model: style.model,
    };
  }

  if (style.promptFormat === 'json') {
    return {
      prompt: buildJsonPrompt(style, vars),
      model: style.model,
    };
  }

  throw new Error(`Unknown prompt format: ${style.promptFormat}`);
}

/**
 * Build a text-format prompt by replacing {placeholders} with values.
 */
function buildTextPrompt(style, vars) {
  let prompt = style.promptTemplate;
  const merged = { ...style.defaults, ...vars };

  for (const [key, value] of Object.entries(merged)) {
    prompt = prompt.replaceAll(`{${key}}`, value || '');
  }

  // Clean up any remaining unreplaced placeholders
  prompt = prompt.replace(/\{[a-zA-Z]+\}/g, '').replace(/\n{3,}/g, '\n\n').trim();

  return prompt;
}

/**
 * Build a JSON-format prompt by merging the template with scene-specific overrides.
 */
function buildJsonPrompt(style, vars) {
  const prompt = {
    prompt: {
      overview: vars.overview || '',
      style: { ...style.promptTemplate.style },
      composition: {
        framing: vars.composition?.framing || '',
        camera: 'slightly elevated viewpoint, mild perspective, not isometric',
        depth_layers: vars.composition?.depth_layers || [],
        balance: 'busy but readable; evenly distributed elements; clear negative space',
      },
      scene: {
        setting: vars.scene?.setting || '',
        main_landmarks: vars.scene?.main_landmarks || [],
        props: vars.scene?.props || [],
      },
      characters: {
        ...style.promptTemplate.characters,
        count: vars.characters?.count || '3-5',
        activities: vars.characters?.activities || [],
      },
      color_palette: {
        ...style.promptTemplate.color_palette,
        dominant_colors: vars.colors || [],
      },
      typography: style.promptTemplate.typography,
      negative_prompt: style.promptTemplate.negative_prompt,
    },
  };

  return JSON.stringify(prompt, null, 2);
}
