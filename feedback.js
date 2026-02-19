/**
 * Feedback Logger
 *
 * Logs which variation the user picks, which were rejected, and any comments.
 * Accumulates into references/user-feedback-learnings.md over time.
 *
 * Usage:
 *   import { logFeedback, appendLearning } from './feedback.js';
 *   logFeedback({ itemId: 'post-001', prompt, picked: 1, total: 3, model: 'gemini', comment: 'loved the colors' });
 */

import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

const FEEDBACK_DIR = './sessions';
const LEARNINGS_PATH = './references/user-feedback-learnings.md';

/**
 * Log a pick/feedback entry for a batch item.
 *
 * @param {Object} entry
 * @param {string} entry.itemId - Item identifier
 * @param {string} entry.prompt - The AI prompt used
 * @param {number} entry.picked - Which variation was picked (1-indexed)
 * @param {number} entry.total - Total variations generated
 * @param {string} entry.model - AI model used
 * @param {string} [entry.comment] - User feedback text
 * @param {string} [entry.batchId] - Batch identifier
 */
export function logFeedback(entry) {
  mkdirSync(FEEDBACK_DIR, { recursive: true });

  const logPath = join(FEEDBACK_DIR, 'feedback-log.jsonl');
  const record = {
    ...entry,
    timestamp: new Date().toISOString(),
  };

  appendFileSync(logPath, JSON.stringify(record) + '\n');
}

/**
 * Append a learning to the user-feedback-learnings.md file.
 *
 * @param {string} learning - A learning or pattern to record
 */
export function appendLearning(learning) {
  const header = '\n\n---\n\n## Auto-logged Learnings\n\n';

  if (!existsSync(LEARNINGS_PATH)) {
    writeFileSync(LEARNINGS_PATH, `# User Feedback Learnings\n${header}`);
  }

  const content = readFileSync(LEARNINGS_PATH, 'utf-8');
  if (!content.includes('## Auto-logged Learnings')) {
    appendFileSync(LEARNINGS_PATH, header);
  }

  const entry = `- **${new Date().toISOString().split('T')[0]}**: ${learning}\n`;
  appendFileSync(LEARNINGS_PATH, entry);
}

/**
 * Read all feedback entries.
 *
 * @returns {Object[]} Array of feedback records
 */
export function readFeedback() {
  const logPath = join(FEEDBACK_DIR, 'feedback-log.jsonl');
  if (!existsSync(logPath)) return [];

  return readFileSync(logPath, 'utf-8')
    .trim()
    .split('\n')
    .filter(Boolean)
    .map(line => JSON.parse(line));
}
