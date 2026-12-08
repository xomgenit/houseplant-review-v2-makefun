// Your Houseplant's One-Line Review of You — the plant files its review.
// One line, 120 chars: survival record, one broken promise, one verdict.
import { mkdirSync, writeFileSync } from "node:fs";

const survivorTally = "I have survived three vacations, two repottings,";
const brokenPromise = "and one 'I'll water you tomorrow' —";
const finalVerdict = "I give him 2/5 and a leaf of mercy.";

const reviewLine = [survivorTally, brokenPromise, finalVerdict].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reviewLine, "utf8");
console.log(reviewLine);
