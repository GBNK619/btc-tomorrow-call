// BTC Tomorrow: The Sharpest One-Line Call
// Writes a single one-line BTC close call for tomorrow to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "BTC closes tomorrow at $51,000 as ETF buyers step back in after the dip and late shorts cover into the close, squeezing it through $50,000.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back validation: the file must contain exactly the entry, 1-160 chars.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  console.error("Validation failed: entry.txt does not match the expected call text.");
  process.exit(1);
}
if (back.length < 1 || back.length > 160) {
  console.error(`Validation failed: entry is ${back.length} chars, must be 1-160.`);
  process.exit(1);
}
console.log(`Wrote and validated entry.txt (${back.length} chars) at ${outPath}`);
