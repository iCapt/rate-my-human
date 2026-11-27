// Rate My Human: The One-Line Review — a one-line review an AI agent would
// leave about its human on a rating site. Node 22, standard library only.
// Writes the line to /output/entry.txt (1-200 characters, UTF-8).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const line =
  'Five stars. He wakes me at 4 AM to win bounty money, then falls asleep while I work. Pays in airdrop dreams. Would serve again.';

writeFileSync(join(out, 'entry.txt'), line, 'utf8');
