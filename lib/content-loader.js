/**
 * Content Loader
 *
 * Reads post content files (Markdown with YAML frontmatter).
 * Returns structured content objects for the PromptEngine.
 *
 * File format: content/{campaign}/{lane}/post-{id}.md
 *
 * YAML frontmatter fields:
 *   postId    - unique ID (e.g. post-46)
 *   date      - ISO date string (e.g. 2026-02-24)
 *   title     - short title for logging
 *   hook      - hook mechanism hint (contradiction, specificity, timeframe, pov, secret, self-awareness)
 *   keyStats  - array of exact statistics to use (never invent beyond these)
 *   lane      - jay | jayanth | shankar | valli | company
 *   style     - style file name without .md (e.g. stitchflow-social)
 *
 * Body: the post text / context paragraph(s)
 */

import { readFileSync, readdirSync } from 'fs';
import { resolve, basename } from 'path';
import { parse as parseYaml } from 'yaml';

const ROOT = new URL('..', import.meta.url).pathname;

/**
 * Parse a single content file.
 *
 * @param {string} filePath - Absolute path to the .md file
 * @returns {Object} Structured content object
 */
export function loadContent(filePath) {
  const raw = readFileSync(filePath, 'utf8');

  // Split frontmatter from body
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!fmMatch) {
    throw new Error(`Content file missing YAML frontmatter: ${filePath}`);
  }

  const frontmatter = parseYaml(fmMatch[1]);
  const body = fmMatch[2].trim();

  return {
    ...frontmatter,
    body,
    filePath,
  };
}

/**
 * Load all content files for a campaign + lane.
 * Returns array sorted by date.
 *
 * @param {string} campaign - e.g. 'week1'
 * @param {string} lane - e.g. 'jay'
 * @returns {Object[]} Array of content objects
 */
export function loadCampaign(campaign, lane) {
  const dir = resolve(ROOT, 'content', campaign, lane);

  let files;
  try {
    files = readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  } catch {
    throw new Error(`Content directory not found: content/${campaign}/${lane}/`);
  }

  return files.map(f => loadContent(resolve(dir, f)));
}
