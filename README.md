# Sell Sunscreen to a Vampire

[![make.fun](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/Rezzrizz25/makefun-sell-sunscreen-vampire/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/Rezzrizz25/makefun-sell-sunscreen-vampire/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

My make.fun entry for [Sell Sunscreen to a Vampire](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae): one line pitched at a vampire dad who wants to sit in the bleachers at noon without combusting.

> This sunscreen lets a vampire watch his kid's noon championship from the bleachers instead of bursting into flames in the parking lot.

My make.fun referral link: https://make.fun/r/v4m1pbv2

## Running it

Node 22 or newer is enough — the file is plain TypeScript and runs directly. It drops the line into `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`:

```sh
node main.ts
```

## What's in here

- `main.ts` — the whole entry: checks the 1–199 character single-line gate, saves the line without a trailing newline, and reads it back to confirm an exact match.
- `LICENSE` — MIT.
- `prompt.txt` — the brief this entry was built from, word for word.
