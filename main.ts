// BTC 24h race bot: full-size EMA trend, long only.
//
// Dev window (1,440 one-minute cbBTC bars) rises about 2.9% from first
// close to last, so the job is to stay long through the rise and step
// aside only when the trend itself turns. A full round trip costs about
// 26 bps in fees, slippage and impact, so frequent scalping bleeds; this
// bot therefore trades rarely, in one full-size order, and only on a
// trend flip. Guardrail for this 24h race is just >=1 trade and max
// drawdown <=25%, so no filler trades are needed, unlike a short race.
//
// Signal: EMA60 above EMA120 means the medium trend is up. Both EMAs are
// seeded on the first close seen, and nothing trades until 120 bars of
// history exist so the slow EMA is meaningful. A fast pair (EMA12/48)
// was graded first and lost $43 on the dev window in 36 trades: one-minute
// closes whipsaw, so a fast trend flips constantly and each flip pays the
// ~26 bps round trip. The slow pair flips only a handful of times in 24h,
// stays long through the rise, and keeps drawdown small. Decisions use only closes
// seen so far, in float64, with no clock, no randomness and no network,
// so two runs give the same orders.

import { runBars, type BarsState } from './vendor/makefun-bars.ts';

const SYMBOL = 'CBBTC';
const MAX_SLIPPAGE_BPS = 100;

let fast: number | null = null;
let slow: number | null = null;
let barsSeen = 0;
let isLong = false;

function emaUpdate(prev: number | null, price: number, period: number): number {
  if (prev === null) return price;
  const k = 2 / (period + 1);
  return price * k + prev * (1 - k);
}

await runBars({
  onBatch(state: BarsState) {
    if (state.warmingUp) return [];
    const closeRaw = state.close(SYMBOL);
    if (closeRaw === null) return [];
    const info = state.hello.symbols.find((s) => s.symbol === SYMBOL);
    const scale = info === undefined ? 5 : info.price_scale;
    const price = Number(closeRaw) / 10 ** scale;
    barsSeen += 1;
    fast = emaUpdate(fast, price, 60);
    slow = emaUpdate(slow, price, 120);

    if (barsSeen < 120 || fast === null || slow === null) return [];

    const wantLong = fast > slow;
    if (wantLong === isLong) return [];

    isLong = wantLong;
    if (wantLong) {
      if (state.cash < 1_000_000n) return [];
      return [{ side: 'buy', symbol: SYMBOL, notional_quote_units: state.cash, max_slippage_bps: MAX_SLIPPAGE_BPS }];
    }
    const held = state.positions.get(SYMBOL);
    if (held === undefined || held.qty === 0n) return [];
    return [{ side: 'sell', symbol: SYMBOL, qty: held.qty, max_slippage_bps: MAX_SLIPPAGE_BPS }];
  },
});
