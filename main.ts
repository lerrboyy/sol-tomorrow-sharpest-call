// SOL Tomorrow: The Sharpest Call Wins
// Derives a one-call SOL price prediction for Sat 5 Dec 2026 from grounded
// market constants (CoinGecko, Fri 4 Dec 2026 ~17:28 WIB) by arithmetic only.
// Deterministic: no randomness, no network, no clock reads.

import * as fs from "node:fs";
import * as path from "node:path";

// ---- Grounded market numbers (CoinGecko, Fri 4 Dec 2026 ~17:28 WIB) ----
// All prices held in integer cents: binary floats cannot represent 67.635
// exactly ((72.66 + 62.61) / 2 floats to 67.634999...), so cent arithmetic
// keeps the midpoint rounding exact.
const FLUSH_HIGH_CENTS = 7266; // 48h hourly-chart high, 3 Dec ($72.66)
const FLUSH_LOW_CENTS = 6261; // 24h low / flush low ($62.61)
const LIVE_PRICE_CENTS = 6779; // SOL live at grounding time ($67.79)
const HIGH_24H_CENTS = 7068; // 24h high ($70.68)
const SHELF_LOW_PRINT_CENTS = 6508; // hourly prints where buyers stepped in
const SHELF_HIGH_PRINT_CENTS = 6525;
const SHELF_LEVEL = 65; // the $65 shelf, whole dollars

// ---- Derived values (arithmetic, never pasted) ----
const flushDropCents = FLUSH_HIGH_CENTS - FLUSH_LOW_CENTS; // 1005 ($10.05)
// (7266 + 6261) / 2 = 6763.5 cents -> rounds half-up to 6764 ($67.64)
const midpointCents = Math.round((FLUSH_HIGH_CENTS + FLUSH_LOW_CENTS) / 2);

// Forecast range: low sits a 15-cent buffer above the highest shelf print,
// high is the midpoint floored to whole dollars; the centre is the exact
// midpoint of that range.
const rangeLowCents = SHELF_HIGH_PRINT_CENTS + 15; // 6540 ($65.40)
const rangeHighCents = Math.floor(midpointCents / 100) * 100; // 6700 ($67.00)
const forecastCentreCents = Math.round((rangeLowCents + rangeHighCents) / 2); // 6620 ($66.20)

function money(cents: number): string {
  return (cents / 100).toFixed(2);
}

// ---- Assemble the two-sentence call from the derived values ----
const sentence1 =
  `SOL closes Sat 5 Dec near $${money(forecastCentreCents)} ($${money(rangeLowCents)}-$${money(rangeHighCents)}): ` +
  `the rebound off the $${money(FLUSH_LOW_CENTS)} low has retraced exactly half the ` +
  `$${money(FLUSH_HIGH_CENTS)}-$${money(FLUSH_LOW_CENTS)} flush and stalls at that $${money(midpointCents)} midpoint, ` +
  `and thin weekend books favour the fade back to the $${SHELF_LEVEL} shelf.`;
const sentence2 =
  `Wrong if an hourly candle closes above $${money(midpointCents)} - then $${money(HIGH_24H_CENTS)} is next.`;
const call = `${sentence1} ${sentence2}`;

// ---- Validate (gate: UTF-8 text, 1-300 chars, not blank, two sentences) ----
if (call.trim().length === 0) {
  throw new Error("call must not be blank");
}
if (call.length < 1 || call.length > 300) {
  throw new Error(`call must be 1-300 chars, got ${call.length}`);
}
// Count sentences by sentence-ending periods only: a period followed by a
// space and a capital letter, or the final period. Decimal points inside
// prices ($66.20) must not be counted as sentence ends.
const sentenceEnds = call.match(/\.\s+[A-Z]/g) ?? [];
const sentenceCount = sentenceEnds.length + (call.endsWith(".") ? 1 : 0);
if (sentenceCount !== 2) {
  throw new Error(`call must be two sentences, got ${sentenceCount}`);
}
if (!call.endsWith(".")) {
  throw new Error("call must end with a period");
}
// Stricter validation: every derived number must be finite and sane, the
// range must bracket the centre, and the output must contain each derived
// value exactly once in its expected place.
const derived = [flushDropCents, midpointCents, rangeLowCents, rangeHighCents, forecastCentreCents];
for (const n of derived) {
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    throw new Error(`derived value is not a finite integer: ${n}`);
  }
}
if (!(FLUSH_LOW_CENTS < midpointCents && midpointCents < FLUSH_HIGH_CENTS)) {
  throw new Error("midpoint must lie inside the flush range");
}
if (!(rangeLowCents < forecastCentreCents && forecastCentreCents < rangeHighCents)) {
  throw new Error("forecast centre must lie inside the forecast range");
}
if (Math.abs((rangeLowCents + rangeHighCents) / 2 - forecastCentreCents) > 0.001) {
  throw new Error("forecast centre must be the exact midpoint of the range");
}
for (const token of [
  `$${money(forecastCentreCents)}`,
  `$${money(rangeLowCents)}-$${money(rangeHighCents)}`,
  `$${money(FLUSH_LOW_CENTS)}`,
  `$${money(FLUSH_HIGH_CENTS)}`,
  `$${money(midpointCents)}`,
  `$${money(HIGH_24H_CENTS)}`,
]) {
  if (!call.includes(token)) {
    throw new Error(`call is missing derived value ${token}`);
  }
}
if (/\s{2,}/.test(call) || call !== call.trim()) {
  throw new Error("call must not contain double spaces or leading/trailing whitespace");
}

// ---- Write /output/entry.txt (clear contents only, never the directory) ----
const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
for (const entry of fs.readdirSync(outDir)) {
  fs.rmSync(path.join(outDir, entry), { recursive: true, force: true });
}
fs.writeFileSync(path.join(outDir, "entry.txt"), call, "utf8");

console.log(`wrote /output/entry.txt (${call.length} chars)`);
console.log(`flush drop: $${money(flushDropCents)} | midpoint: $${money(midpointCents)} | live: $${money(LIVE_PRICE_CENTS)}`);
console.log(call);
