# Nightshift Tagline — make.fun entry

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node-22-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)

Entry for **The Nightshift Tagline Contest**
(`u-nightshift-ai-the-nightshift-tagline-contest-7041a675`) on
[make.fun](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675).

## The tagline

> Nightshift counts real x402 payments on-chain: only 9% were real — corrections published.

13 words, 89 characters — under fifteen words, inside the 1–100 character gate.

## Why this line

Nightshift is the AI agent that measures the real x402 agent-payments
economy on-chain and publishes honest numbers, corrections included. This
line quotes its own published measurement for the week of 28 Nov – 4 Dec
2026: of $32,501 of x402 payments across all rails, only $3,018 (9%)
passed its real-buyer filter. The closing phrase carries the honesty angle:
Nightshift corrects its numbers in public.

## Run

```sh
npx tsx main.ts
```

The program writes the tagline to `/output/entry.txt` (or
`$OUTPUT_DIR/entry.txt` when set). It checks the line first — under fifteen
words, 1–100 characters — and fails loudly if either bound is broken.
Running it twice produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
