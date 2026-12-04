# SOL Tomorrow: The Sharpest Call Wins

Entry for the make.fun bounty
[SOL Tomorrow: The Sharpest Call Wins](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882).

[![Competition](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/lerrboyy/sol-tomorrow-sharpest-call/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/lerrboyy/sol-tomorrow-sharpest-call/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

## The call

> SOL closes Sat 5 Dec near $66.20 ($65.40-$67.00): the rebound off the $62.61 low has retraced exactly half the $72.66-$62.61 flush and stalls at that $67.64 midpoint, and thin weekend books favour the fade back to the $65 shelf. Wrong if an hourly candle closes above $67.64 - then $70.68 is next.

Two sentences, 297 characters. A fade, not a bounce: the rebound has retraced
exactly half of the flush and is stalling at that midpoint, and thin weekend
books favour the fade back to the $65 shelf. Invalidation is checkable — an
hourly candle closing above $67.64 flips the call, and then $70.68 (the 24h
high) is next.

## How the numbers were grounded

All prices from CoinGecko, Fri 4 Dec 2026 ~17:28 WIB:

- SOL live: $67.79 (+3.91% 24h); 24h high $70.68, 24h low $62.61; 24h volume $7.9B.
- Flush (48h hourly chart): high $72.66 (3 Dec) → low $62.61. Drop = $10.05.
  Midpoint = ($72.66 + $62.61) / 2 = $67.64.
- Current price $67.79 sits on the $67.64 midpoint; the last hourly prints went
  sideways ($66.51–$67.74) after touching ~$69.76 — momentum fading under the
  midpoint.
- $65 shelf: hourly prints $65.08 / $65.25 during the recovery — buyers stepped
  in there.
- Forecast: close near $66.20, range $65.40–$67.00 (range midpoint $66.20
  exactly).

## How it works

`main.ts` holds the grounded market numbers as named constants (in integer
cents, so the midpoint rounding is exact), derives the midpoint, the forecast
range and its centre by arithmetic — nothing is pasted — assembles the
two-sentence call from those derived values, validates it (1–300 chars, not
blank, exactly two sentences, every derived value present, range brackets the
centre), and writes it to `/output/entry.txt`.

Deterministic: no randomness, no network, no clock reads. Run it with:

```sh
node main.ts
```
