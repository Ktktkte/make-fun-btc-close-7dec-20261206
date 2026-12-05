// Bitcoin Closing Price on 7 December — make.fun program/v1 entry.
// Writes the single price prediction + reasoning sentence to
// $MAKEFUN_OUTPUT_DIR/entry.txt (UTF-8, 1-240 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "Bitcoin closes 7 December at $42,847 — sellers drive price toward the $41,334 weekly low, but dip-buyers defend the $42,500 shelf after the failed reclaim of $45,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const scriptDir = dirname(fileURLToPath(import.meta.url));

// Safety: never write into the script's own directory — the grader
// runs with /bot read-only, so output must go only to the env dir.
if (join(outDir) === scriptDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR must not be the script directory");
}

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 240) {
  throw new Error(`entry.txt must be 1-240 chars, got ${ENTRY_TEXT.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
console.log(`Wrote entry.txt (${ENTRY_TEXT.length} chars)`);
