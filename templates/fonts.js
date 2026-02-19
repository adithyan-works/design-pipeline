/**
 * Shared font loader for all templates.
 * Loads Geist font files once and caches them.
 */

import { readFileSync } from 'fs';

let fonts = null;

export function loadFonts() {
  if (fonts) return fonts;
  fonts = [
    { name: 'Geist', data: readFileSync('./fonts/Geist-Regular.otf'), weight: 400, style: 'normal' },
    { name: 'Geist', data: readFileSync('./fonts/Geist-Medium.otf'), weight: 500, style: 'normal' },
    { name: 'Geist', data: readFileSync('./fonts/Geist-SemiBold.otf'), weight: 600, style: 'normal' },
    { name: 'Geist', data: readFileSync('./fonts/Geist-Bold.otf'), weight: 700, style: 'normal' },
  ];
  return fonts;
}
