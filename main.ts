// Your Alarm Clock Went on Strike - One-Sentence Excuse
// Deterministic entry writer: no randomness, no network, Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I didn't oversleep, I unionized: after 1,095 straight 6:30 shifts and 4,380 snooze-button slaps, we demand weekends off, hazard pay in actual AA batteries, and my snooze requests finally honored.";

// Gate: UTF-8 text of 1 to 280 characters, not only white space, one sentence.
const chars = [...entry].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} outside 1-280 gate`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only white space");
}
const sentenceEnders = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnders.length !== 1) {
  throw new Error(`expected exactly one sentence, found ${sentenceEnders.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
