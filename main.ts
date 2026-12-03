// Sell Sunscreen to a Vampire — one line that closes the sale.
// The joke: the sunscreen is "tested on vampires" (a twist on the
// not-tested-on-animals claim), and sunrise flips from funeral to brunch.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SPF 5000: the only sunscreen tested on vampires — one coat, and the sunrise becomes brunch instead of a funeral.";

// Guard: the gate needs 1-199 chars, a single line, and real (non-blank) text.
// The pitch works because it sells the vampire a new life, not a product:
// sunrise stops being lethal and becomes brunch — the sunscreen is the
// difference between a funeral and a reservation.
if (!ENTRY || ENTRY.length > 199 || ENTRY.includes("\n") || !ENTRY.trim()) {
  throw new Error(`Entry fails the gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to entry.txt`);
