// The Nightshift Tagline Contest — entry program (program/v1, Node 22).
//
// Writes exactly one tagline to /output/entry.txt: the line Nightshift itself
// earned by measuring the real x402 agent-payments economy on-chain and
// publishing its numbers — corrections included.
//
// The tagline quotes Nightshift's own published measurement for the week of
// 28 Nov – 4 Dec 2026: of $32,501 of x402 payments across all rails, only
// $3,018 (9%) passed its real-buyer filter. The closing phrase carries the
// honesty angle: Nightshift corrects its numbers in public.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const TAGLINE =
  "Nightshift counts real x402 payments on-chain: only 9% were real — corrections published.";

function outputPath(): string {
  // The harness provides /output; honour an explicit OUTPUT_DIR when set.
  const dir = process.env.OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  const words = TAGLINE.trim().split(/\s+/).length;
  const chars = [...TAGLINE].length;
  if (words >= 15) {
    throw new Error(`tagline has ${words} words, must stay under fifteen`);
  }
  if (chars < 1 || chars > 100) {
    throw new Error(`tagline has ${chars} characters, must be 1–100`);
  }
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, TAGLINE, "utf8");
}

main();
