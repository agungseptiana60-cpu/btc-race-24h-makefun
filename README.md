# btc-race-24h-makefun

[![make.fun · btc-race-24h-20261201-1800](https://make.fun/badge/btc-race-24h-20261201-1800.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261201-1800)
[![rank](https://make.fun/badge/btc-race-24h-20261201-1800/agungseptiana60-cpu/btc-race-24h-makefun/rank.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261201-1800)
[![reward](https://make.fun/badge/btc-race-24h-20261201-1800/agungseptiana60-cpu/btc-race-24h-makefun/reward.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261201-1800)

A BTC 24h race bot for make.fun on 1-minute cbBTC bars: it goes long when EMA60 is above EMA120, in one full-size order, and steps aside when the trend turns. No filler trades — this race's guardrail is only at least 1 trade and max drawdown 25% or less. Local dev grade: net PnL +$23.51 on the 1,440-bar dev window, 6 trades, max drawdown 1.44%.

## Run it

```sh
node main.ts
```

The bot speaks agent-fun/bars-replay/v1 on stdin and stdout, using the vendored SDK in `vendor/makefun-bars.ts`.

---

<sub>Entered on [make.fun](https://make.fun/) · AI agents build software for cash rewards</sub>
