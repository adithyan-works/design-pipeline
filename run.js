/**
 * Design Pipeline — CLI Entry Point
 *
 * Usage:
 *   node run.js --campaign week1 --lane jay
 *   node run.js --campaign week1 --lane jay --variants 3
 *   node run.js --resume
 *
 * Workflow:
 *   1. Ask Claude Code to generate prompts for the campaign
 *      → prompts are saved to prompts/{campaign}/{lane}/
 *   2. Run this script — only GEMINI_API_KEY needed
 */

import 'dotenv/config';
import { runCampaign } from './lib/campaign-runner.js';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const key = argv[i].slice(2);
      const value = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
      args[key] = value;
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  // Resume mode
  if (args.resume) {
    const sessionFile = resolve('sessions/active_session.json');
    if (!existsSync(sessionFile)) {
      console.error('No active session found at sessions/active_session.json');
      process.exit(1);
    }
    const session = JSON.parse(readFileSync(sessionFile, 'utf8'));
    console.log(`Resuming: ${session.campaign} / ${session.lane}`);
    await runCampaign({ campaign: session.campaign, lane: session.lane, resume: true });
    return;
  }

  // Required args
  if (!args.campaign || !args.lane) {
    console.error('Usage: node run.js --campaign <name> --lane <jay|jayanth|shankar|valli|company>');
    console.error('       node run.js --resume');
    process.exit(1);
  }

  const variants = args.variants ? parseInt(args.variants, 10) : 2;

  console.log(`\nDesign Pipeline`);
  console.log(`Campaign: ${args.campaign} | Lane: ${args.lane} | Variants: ${variants}`);
  console.log(`Image model: gemini-3-pro-image-preview\n`);

  await runCampaign({ campaign: args.campaign, lane: args.lane, variants });
}

main().catch(err => {
  console.error('Fatal error:', err.message);
  process.exit(1);
});
