// One-Sentence Moon Restaurant Review — entry program.
// Writes a single-sentence restaurant review of the Moon to
// <outputDir>/entry.txt (default /output, override via MAKEFUN_OUTPUT_DIR).
// Deterministic: no network, no wall-clock, no randomness, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a two-star verdict from a diner who just ate at the
// Sea of Tranquility dining room. ONE fresh comic idea (the lunar
// day makes a single seating last 14 days — the duck went cold on
// day 3, the bill still hasn't arrived), everything else straight
// critic texture (Earthrise, $480 tasting menu, a clear
// recommendation in the last clause). No pun pile, no freeze-dried
// gag, no air fee.
const ENTRY =
  "Two stars: the Sea of Tranquility dining room pairs a $480 tasting menu with an Earthrise, but its only seating lasts 14 days, my duck went cold on day 3, and the bill still hasn't arrived — eat before you land.";

function main(): void {
  // Gate (mirrors RULES.txt): UTF-8, 1-240 characters, not only
  // whitespace, exactly one sentence (one terminal period, no
  // newline inside, no other sentence-ending punctuation).
  const text = ENTRY;
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry length ${text.length} outside 1-240`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
