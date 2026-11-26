// The Self-Checkout Is Judging You — make.fun entry
// A single judgmental remark from a self-checkout machine, written to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "BEEP. Twelve yoghurts. No spoon, no plan, no dinner. I have scanned your entire personality. It expires Friday.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
