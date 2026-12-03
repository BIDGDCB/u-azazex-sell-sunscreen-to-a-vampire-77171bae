// Sell Sunscreen to a Vampire.
// Writes one single line (<=199 chars) selling sunscreen to a vampire.
// The pitch skips the usual coffin/mirror/garlic gags and sells the
// daytime life the bottle unlocks: brunch, a patio table, sunlight made
// optional — immortality with somewhere to sit in it.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  "One bottle of SPF 100 and you can finally do brunch. Sunlight's optional now — immortality, with a patio table.";

if ([...ENTRY].length > 199) throw new Error('entry over 199 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
