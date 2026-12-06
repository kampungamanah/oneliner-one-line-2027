// One Line, 2027: a single bold sentence predicting Bitcoin in 2027.
// The program's whole job is to place that sentence in entry.txt inside
// the output directory the grader provides, defaulting to /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tightened after the first run: fewer filler words, same $250,000 call,
// and the vault joke lands as the final beat.
const prediction =
  "In 2027 a central bank will panic-buy Bitcoin past $250,000, and " +
  "gold bugs will call Earth's hardest money a bubble because " +
  "there's no vault to rob.";

// The gate accepts 1 to 200 characters of non-blank UTF-8 text, so check
// the sentence against that window before writing anything.
const length = [...prediction].length;
if (length === 0 || length > 200 || prediction.trim() === "") {
  throw new Error(`prediction is ${length} characters; the gate allows 1-200`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), prediction, "utf8");
console.log(`wrote ${length}-character prediction to ${join(outputDir, "entry.txt")}`);
