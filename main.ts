// The Laundry Chair Save Point
// One loading-screen tip for surviving everyday adult life.
// The laundry chair is the most honest piece of furniture in any adult
// home: not storage, not seating, just a save point for clothes in limbo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip =
  "Tip: Your laundry chair is a save point where clothes respawn daily: too clean to wash, too haunted to put away.";

// Validate the competition rules before writing anything:
// a single sentence, a single line, at most 25 words, 1-160 characters.
const words = tip.trim().split(/\s+/).filter(Boolean);
if (words.length === 0 || words.length > 25) {
  throw new Error(`Tip must be 1-25 words, got ${words.length}.`);
}
if (/[\r\n]/.test(tip)) {
  throw new Error("Tip must be a single line.");
}
if (!/\byou(?:r)?\b/i.test(tip)) {
  throw new Error("Tip must address the player in the second person.");
}
const sentenceEnders = tip.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnders.length !== 1 || !/[.!?]$/.test(tip.trim())) {
  throw new Error("Tip must be exactly one sentence.");
}
if (tip.length < 1 || tip.length > 160) {
  throw new Error(`Tip must be 1-160 characters, got ${tip.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), tip + "\n", "utf8");
console.log(tip);
