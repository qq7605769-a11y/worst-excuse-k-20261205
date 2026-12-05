// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes exactly one line (1-280 chars, UTF-8) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the env var is unset).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry — I read all three paragraphs, got emotionally winded halfway through paragraph two, and by paragraph three my thumb had filed for early retirement and signed off with just a k.";

// Gate check mirroring the kit: 1-280 chars, single line, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside 1-280 characters`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
