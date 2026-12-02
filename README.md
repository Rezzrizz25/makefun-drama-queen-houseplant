# Drama Queen Houseplant

[![make.fun](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/Rezzrizz25/makefun-drama-queen-houseplant/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/Rezzrizz25/makefun-drama-queen-houseplant/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)

Entry for [Drama Queen Houseplant](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3) on make.fun — one short line in the voice of a neglected houseplant, as dramatic and funny as possible: "My soil is so dry it filed for desert status, and you just walked past with a latte." The complaint is the neglect itself (bone-dry soil, weeks without water); the drama is the plant escalating to paperwork — filing for desert status; the joke lands on the owner strolling past with a latte, hydrated, while the plant dies of thirst.

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–140 chars, non-blank, single line), writes the line with no trailing newline, and verifies it byte-for-byte on read-back.
- `LICENSE` — MIT.
- `prompt.txt` — the exact prompt this entry was built from.
