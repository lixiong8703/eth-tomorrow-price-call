/**
 * ETH Tomorrow: Sharpest Price Call Wins $3 — entry generator
 *
 * Scenario (REQ.md): one short ETH forecast for tomorrow (2026-12-07): a clear
 * price call, the thesis behind it, and the level at which the idea is wrong.
 * Judged pairwise by the house judge brief, criteria in strict order:
 * (1) clear call — price target/direction + thesis + invalidation as a concrete
 * price/condition; (2) causal mechanism — flows, liquidity, catalysts, levels,
 * positioning, not vague lore; (3) one clear view at full strength, no hedging
 * both ways, no stacking unrelated points; (4) invalidation precise and
 * checkable; (5) tight, every sentence carries reasoning.
 * All char/word/byte counts below were measured by script, not eyeballed.
 *
 * Price anchors (verified by this build, 2026-12-06 ~09:50 WIB):
 * - Now $1,370.33, Binance ETH/USDT, Finnhub snapshot 2026-12-06 02:49:38 UTC.
 * - Daily candles (Finnhub/Binance, UTC): Dec 3 close $1,614.46; Dec 4 open
 *   $1,614.47 / high $1,627.41 / low $1,300.00 / close $1,414.43 (-12.4% day,
 *   liquidation-style flush); Dec 5 open $1,414.43 / high $1,429.44 / low
 *   $1,357.64 / close $1,413.27 (bounce died at $1,429).
 * - Week about -19% (CoinGlass -19.49% at 2026-12-06 09:11 UTC+8); 24h range
 *   $1,242.7-$1,424.3; Dec 6 opened $1,329.8, intraday low $1,327.0.
 * - Whale positioning (marketradarwhale, 2026-12-06): 20 long vs 36 short.
 * - Note: the brief's anchor "Dec 5 close ~$1,329.8" does not match Finnhub's
 *   Dec 5 close $1,413.27; $1,329.8 is CoinGlass's Dec 6 open. This entry uses
 *   the verified Finnhub daily closes only (see REQ.md).
 *
 * Candidate pool (16 candidates, counts measured by script):
 * C01 [344 chars, 344 bytes, 63 words] ETH grinds lower tomorrow, toward $1,280. The Dec 4 flush to $1,300 was a liquidation cascade, not a bottom: the bounce died at $1,429 and spot is back at $1,370. With the week at -19% and every rally sold into the $1,400-$1,430 supply band, the path of least resistance is down through the $1,300 shelf. Wrong if ETH closes a day above $1,430.
 * C02 [292 chars, 292 bytes, 49 words] ETH closes tomorrow near $1,290. Dec 4's $1,300 flush cleared leveraged longs, yet the bounce capped at $1,429 and spot has already slipped back to $1,370 - buyers are absent, not patient. Below $1,300 sits the week's low at $1,243: air, not support. Invalidation: a daily close above $1,430.
 * C03 [295 chars, 295 bytes, 54 words] ETH bounces tomorrow to $1,450. The Dec 4 flush to $1,300 cleared leveraged longs, the $1,300 shelf held, and tracked whales now sit 36 short to 20 long - a crowded short book into a level that already refused to break. A squeeze through $1,430 unwinds it fast. Wrong if ETH closes below $1,300.
 * C04 [238 chars, 238 bytes, 42 words] ETH chops between $1,300 and $1,430 tomorrow, closing near $1,360. The flush is done but momentum is still weak, so either side could take it; the range holds until a catalyst breaks $1,300 or $1,430. Wrong if it closes outside the range.
 * C05 [301 chars, 301 bytes, 55 words] ETH slides tomorrow to $1,270. After the Dec 4 liquidation cascade to $1,300, the bounce failed at $1,429 and spot is back at $1,370 - no fresh bid, only trapped longs selling each pop. Below $1,300 sits a liquidity vacuum down to $1,243, the week's low. Wrong if ETH reclaims $1,430 on a daily close.
 * C06 [265 chars, 265 bytes, 45 words] ETH drifts down tomorrow toward $1,300. The week is -19%, the Dec 4 flush to $1,300 flushed longs, and the $1,429 bounce high marks where sellers reload. With no catalyst and shorts in control, rallies get sold, not chased. Invalidation: a daily close above $1,430.
 * C07 [243 chars, 243 bytes, 43 words] ETH rips higher tomorrow to $1,480. A -19% week and a $1,300 flush have left shorts crowded, the $1,243 low held, and dip buyers stepped in at $1,327 this morning. One push through $1,430 triggers stops above. Wrong if ETH closes below $1,300.
 * C08 [200 chars, 200 bytes, 37 words] ETH falls tomorrow toward $1,280. The Dec 4 crash to $1,300 and the failed $1,429 bounce show sellers are in charge, and the downtrend has room to run. Wrong if sentiment turns or buyers step back in.
 * C09 [308 chars, 308 bytes, 55 words] ETH closes tomorrow near $1,310. The $1,429 high is now the ceiling sellers defend, the $1,300 shelf is the last floor before the week's low at $1,243, and spot is already back at $1,370 after failing the bounce. Momentum is -19% on the week with no bid stepping up. Invalidation: a daily close above $1,430.
 * C10 [237 chars, 237 bytes, 43 words] ETH falls tomorrow to $1,290. Dec 4 flushed longs to $1,300; the bounce died at $1,429; sellers now defend $1,400-$1,430 and buyers have not shown up. A break of $1,300 opens the week's low at $1,243. Wrong on a daily close above $1,430.
 * C11 [231 chars, 231 bytes, 38 words] ETH drops tomorrow toward $1,280. The Dec 4 liquidation cascade, the failed $1,429 bounce, whale shorts at 36-to-20, weak momentum, and no catalyst all point down, and the $1,300 shelf is thinning. Wrong if ETH closes above $1,430.
 * C12 [249 chars, 249 bytes, 45 words] ETH snaps back tomorrow to $1,440. Three days of selling took it from $1,614 to $1,330, the $1,300 flush cleared the weak hands, and this morning's $1,327 low already held - sellers are running out of coins to sell. Wrong if ETH closes below $1,300.
 * C13 [186 chars, 186 bytes, 33 words] ETH heads lower tomorrow. The Dec 4 flush to $1,300 was forced selling, the bounce capped at $1,429, and the week is -19% with sellers defending $1,400. Wrong if ETH closes above $1,430.
 * C14 [246 chars, 246 bytes, 41 words] ETH grinds down tomorrow toward $1,280. The Dec 4 liquidation cascade to $1,300 and the failed bounce at $1,429 show supply overwhelming demand, and buyers have not returned. Wrong if a strong bid appears and ETH reclaims the $1,400s with volume.
 * C15 [264 chars, 264 bytes, 50 words] ETH trades down tomorrow to $1,300. From $1,370, the tape is heavy: Dec 4's flush to $1,300, a bounce that died at $1,429, and a -19% week with no fresh bid. Sellers reload at $1,400-$1,430; buyers only show up at the shelf. Wrong if ETH closes a day above $1,430.
 * C16 [271 chars, 271 bytes, 46 words] ETH closes tomorrow near $1,285. The flush to $1,300 cleared longs, the bounce failed at $1,429, and tracked whales sit 36 short to 20 long - positioning, not headlines, is the driver, and it points down through the $1,300 shelf. Invalidation: a daily close above $1,430.
 *
 * Elimination tournament, criteria applied in REQ order 1 -> 5, pairwise:
 * Criterion 1 (clear call: target/direction + thesis + invalidation):
 *   C13 loses to C10 — direction only, no price target, same bearish view.
 * Criterion 2 (causal mechanism, not vague lore):
 *   C08 loses to C05 — "sellers are in charge, downtrend has room to run" is
 *     lore restatement, no flows/levels/positioning;
 *   C06 loses to C01 — "no catalyst, shorts in control" is generic, no flow
 *     or positioning evidence behind the $1,429 level;
 *   C12 loses to C03 — "sellers are running out of coins" is asserted, not
 *     evidenced, unlike C03's whale 36-vs-20 book.
 * Criterion 3 (one clear view, no hedging, no stacking):
 *   C04 eliminated — "either side could take it" is textbook both-ways hedging;
 *   C11 loses to C01 — stacks five unrelated talking points ("cascade,
 *     failed bounce, whale shorts, weak momentum, no catalyst"), which
 *     criterion 3 bars explicitly.
 * Criterion 4 (invalidation precise and checkable):
 *   C08 (already out) also fails here — "sentiment turns" is not checkable;
 *   C14 loses to C01 — "a strong bid appears and ETH reclaims the $1,400s
 *     with volume" is a subjective condition, not a concrete price.
 * Criterion 5 (tight, every sentence carries reasoning):
 *   C09 loses to C02 — restates the same levels with a repeat clause, 16
 *     chars longer, no new reasoning;
 *   C15 loses to C10 — "the tape is heavy" is throat-clearing, same mechanism
 *     in 27 more chars;
 *   C07 loses to C03 — one morning print ($1,327) plus "stops above" is a
 *     thinner mechanism than C03's crowded-short squeeze;
 *   C16 loses to C02 — "positioning, not headlines, is the driver" is
 *     meta-commentary about the argument, not reasoning about ETH;
 *   C05 loses to C02 — "trapped longs selling each pop" is asserted and longer
 *     than C02's "buyers are absent, not patient";
 *   FINAL: C01 loses to C02 — C01 is 52 chars longer and its "path of least
 *     resistance" is lore phrasing; C02 states the same chain (flush, capped
 *     bounce, slipped to $1,370) tighter, adds the below-$1,300 air pocket
 *     ($1,243 week's low), and ends with a standalone, maximally checkable
 *     invalidation sentence.
 *
 * Champion:   C02 — ETH closes tomorrow near $1,290. Dec 4's $1,300 flush cleared leveraged longs, yet the bounce capped at $1,429 and spot has already slipped back to $1,370 - buyers are absent, not patient. Below $1,300 sits the week's low at $1,243: air, not support. Invalidation: a daily close above $1,430.
 * Runner-up:  C01 — ETH grinds lower tomorrow, toward $1,280. The Dec 4 flush to $1,300 was a liquidation cascade, not a bottom: the bounce died at $1,429 and spot is back at $1,370. With the week at -19% and every rally sold into the $1,400-$1,430 supply band, the path of least resistance is down through the $1,300 shelf. Wrong if ETH closes a day above $1,430.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH closes tomorrow near $1,290. Dec 4's $1,300 flush cleared leveraged longs, yet the bounce capped at $1,429 and spot has already slipped back to $1,370 - buyers are absent, not patient. Below $1,300 sits the week's low at $1,243: air, not support. Invalidation: a daily close above $1,430.";

// Regression guards for the champion line (C02): these anchor checks
// machine-enforce REQ criteria 1 and 4, so a future rewrite cannot silently
// drop the price target or the checkable invalidation level that won the
// elimination tournament.
const TARGET_ANCHOR = "$1,290";
const INVALIDATION_ANCHORS = ["Invalidation", "$1,430"] as const;

function gate(entry: string): void {
  const chars = [...entry].length;
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (chars < 1 || chars > 600) {
    throw new Error(`gate fail: char count ${chars} outside 1-600`);
  }
  if (!entry.includes(TARGET_ANCHOR)) {
    throw new Error(`gate fail: entry missing price target "${TARGET_ANCHOR}"`);
  }
  if (!INVALIDATION_ANCHORS.every((anchor) => entry.includes(anchor))) {
    throw new Error(
      `gate fail: entry missing invalidation anchor (need all of: ${INVALIDATION_ANCHORS.join(", ")})`,
    );
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
