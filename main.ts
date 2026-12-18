// Dec-17 edition for "Pump.fun 6H Paper Sprint (Dec 17): Free Entry, Top 10 Paid".
// Banks 50% at +18% (down from 85%: the settled Dec-15 board showed
// banking most of the pop caps the tail below the paid places);
// see strategy.ts and DESIGN.md for the evidence.
// The grader runs `node /bot/main.ts`. The strategy lives in
// strategy.ts; the wire protocol is the kit's sdk/ts/makefun-bot.ts,
// vendored byte for byte under vendor/ so the run needs nothing
// installed and no network. Paper money only (10 SOL), ranked by net
// PnL after fees against holding cash. See strategy.ts for the full
// design notes and README.md for the parameter summary.

// Entrypoint stays a thin shell: all parameters live in
// DEFAULT_PARAMS so the one-lever change is auditable in one place.
import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
