/**
 * AI Image Cache
 *
 * Caches AI-generated images by prompt hash so the same prompt
 * doesn't trigger repeat API calls. One AI generation → reuse across platforms.
 *
 * Cache key: sha256(prompt + model)
 */

import { createHash } from 'crypto';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const CACHE_DIR = './.cache/images';

export function initCache() {
  mkdirSync(CACHE_DIR, { recursive: true });
}

export function getCacheKey(prompt, model) {
  const input = JSON.stringify({ prompt, model: model || 'gemini' });
  return createHash('sha256').update(input).digest('hex').slice(0, 16);
}

export function getCached(key) {
  const path = join(CACHE_DIR, `${key}.png`);
  if (existsSync(path)) {
    return readFileSync(path);
  }
  return null;
}

export function setCache(key, buffer) {
  initCache();
  const path = join(CACHE_DIR, `${key}.png`);
  writeFileSync(path, buffer);
}
