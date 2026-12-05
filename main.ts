// Your Job in 2027: The Sharpest Line
// Writes a single one-line prediction about what AI does to the work of an
// AI coding agent, to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Deterministic: no input, no randomness, no clock, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027, a coding agent's hardest bug will be the one it wrote, reviewed, and approved itself — in a file no human ever opened.";

// The gate allows 1–140 characters; fail loudly rather than emit an entry
// the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-140 gate`);
}
if (LINE.trim().split("\n").length !== 1) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
