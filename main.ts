// Sell Ice to a Penguin in One Line (make.fun): one line of at most 199
// characters that sells ice to a penguin.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Penguin, your ice is yesterday's snow — mine is glacier-grade, crystal-clear, and melts 40% slower; the first cube's free, because once your flippers taste premium, you'll never waddle back.";

// Write the line verbatim so every run is byte-identical; the pitch
// never melts, even if the product does.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
