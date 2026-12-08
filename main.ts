// Your Houseplant's One-Line Review of You — make.fun entry.
// The review, in the plant's own voice: three vacations survived,
// two repottings endured, and one promise of water that never came —
// yet the verdict still ends with a leaf of mercy.
// Gate: /output/entry.txt, UTF-8, 1-199 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const survivedOrdeals =
  "I have survived three vacations, two repottings, and one";
const brokenPromise =
  " 'I'll water you tomorrow' — I give him 2/5 and a leaf of mercy.";
const review = survivedOrdeals + brokenPromise;

if (review.length < 1 || review.length > 199 || !review.trim()) {
  throw new Error("entry must be 1-199 non-blank characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote ${review.length} chars to ${join(outDir, "entry.txt")}`);
