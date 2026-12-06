# ETH Tomorrow: Sharpest Price Call

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/lixiong8703/eth-tomorrow-price-call/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/lixiong8703/eth-tomorrow-price-call/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

One short ETH forecast for tomorrow: a price call ($1,290), the thesis behind it (Dec 4's $1,300 liquidation flush in a $3.6B liquidation day, a bounce capped at $1,429, spot back near $1,370 after opening today at $1,329.8 with no follow-through bid, and the week's low at $1,243 below $1,300 — a one-touch wick reclaimed within hours, not a shelf), and a checkable invalidation (a daily close above $1,430). It was picked from a 16-candidate pool by a pairwise elimination tournament run in the judge's stated criteria order (clear call first, then causal mechanism, single view, precise invalidation, tightness); the full pool and tournament are recorded in the header comment of `main.ts`. Price anchors were verified live at build time (Binance ETH/USDT $1,370.33, 2026-12-06 09:49 WIB; Dec 4 close $1,414.43, Dec 5 close ~$1,329.8, Dec 5 low $1,243.20).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program self-checks the entry at runtime (1–600 characters, single line, non-blank, price target and invalidation anchors present) and throws if any gate fails.
