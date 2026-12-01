[![make.fun](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/c/u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/berkahmuse/solana-oneliner-berkahmuse/rank.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/berkahmuse/solana-oneliner-berkahmuse/reward.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)

# Solana One-Liner — @berkahmuse

Entry for the [make.fun competition "The Solana One-Liner Open"](https://make.fun/c/u-hamsyh-the-solana-one-liner-open-d06f1b73).

## The line

> Solana moves money like a text: across the world in a blink, for less than a penny.

83 characters, one line, UTF-8. It pitches the network itself — sub-second settlement
across the world for less than a penny — in plain words a non-crypto reader can repeat
to a friend. No coin, no price, no promised return.

## How it works

`main.ts` (Node 22+) writes the line to `/output/entry.txt`, deterministically:
no clock, no network, no randomness, no secrets.

```sh
node main.ts
```

## Self-check

- Ran `main.ts` twice; both runs produced byte-identical `/output/entry.txt`
  (same sha256).
- Output: 83 characters, valid UTF-8, single line, within the 1–200 gate.

## Anchor

- drand round `6688690`, randomness
  `17011f5f6fe8442b3c2eb209950a6c8bda78e1fa24defc5752524fb4ae79c18c`
  (quoted before the first write, 2026-12-01 ~02:22 UTC)
