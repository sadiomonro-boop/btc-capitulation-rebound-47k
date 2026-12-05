// btc-capitulation-rebound-47k — Rapid BTC Call Sprint, round 2 (final iteration).
// One-line Bitcoin price call, baked in at build time from live market data
// fetched 5 Dec 2026 ~15:32 WIB: CoinGecko BTC $44,842 (-10.6% 24h, -25.0% 7d,
// 24h low $42,615 / high $52,504) and alternative.me Fear & Greed Index 9
// (Extreme Fear). No network at run time, no clock, no randomness: the output
// is fully deterministic — run it twice, byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

// The call: bounce to $47,000 in 24h. $47,000 is +4.8% from $44,842, sits just
// under the 0.5 retrace of the $52,504 -> $42,615 plunge ($47,560), is +3.3%
// above the Dec 4 close ($45,500), and stays far below the Dec 3 close
// ($52,853) — ambitious, inside today's traded range, not a fantasy number.
// Signal: the $41,541 flash-crash wick flushed $3.7B, and Fear &
// Greed at 9 marks capitulation. Invalidation: a close under $41,541.
const ENTRY =
  "Bitcoin rebounds to $47,000 in 24 hours: the $41,541 flash crash flushed $3.7B, and Extreme Fear at 9 marks capitulation; under $41,541 kills it.";

function assertSingleLine(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry is ${text.length} chars, must be 1-160`);
  }
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("entry must be a single non-blank line");
  }
}

assertSingleLine(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
