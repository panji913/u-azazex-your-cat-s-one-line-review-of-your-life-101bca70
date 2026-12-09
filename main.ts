// Your Cat's One-Line Review of Your Life Choices
// make.fun entry by @panji913 — a tiny deterministic Node program.
//
// It writes one fixed line — the cat's review — to /output/entry.txt
// (or to the directory in MAKEFUN_OUTPUT_DIR when set). No input, no
// clock, no network, no randomness: every run writes exactly the same
// bytes, so the judges always read the same review. The line is 131
// characters, inside the competition's 1–199 character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "He quit going out, bought a heated blanket, and now I rule his chest like a throne — 5 stars, the best bad decision he's ever made.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(review);
