/**
 * Template Registry
 *
 * Maps template names to render functions.
 * Each template function signature: (data, platform, brand) => { pngBuffer, illustrationZone }
 */

import { statCard } from './stat-card.js';
import { quoteCard } from './quote-card.js';
import { hero } from './hero.js';
import { ogCard } from './og-card.js';
import { carouselSlide } from './carousel-slide.js';
import { uiMockup } from './ui-mockup.js';

export const templates = {
  'stat-card': statCard,
  'quote-card': quoteCard,
  'hero': hero,
  'og-card': ogCard,
  'carousel-slide': carouselSlide,
  'ui-mockup': uiMockup,
};

/**
 * Get a template by name
 * @param {string} name - Template name
 * @returns {Function} Template render function
 */
export function getTemplate(name) {
  const template = templates[name];
  if (!template) {
    throw new Error(`Unknown template: ${name}. Available: ${Object.keys(templates).join(', ')}`);
  }
  return template;
}
