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
//
// Why the shell matters for this edition: the Dec-15 book
// settled 406/3581 at +1.52% while the top three returned
// +153%, +102% and +85%. Nothing in that gap points at the
// wire protocol, the vendor SDK or the order plumbing; it
// points at position shape after the first pop. Keeping the
// entrypoint byte-stable apart from this note means the
// Dec-17 result can be compared with Dec-15 without any
// doubt about what actually changed between the two books:
// bankShare, and only bankShare.
//
// The vendor copy is byte for byte the kit's own bot SDK,
// so the run needs nothing installed and no network. That
// determinism is load-bearing: the grader executes the bot
// twice and the two order streams must agree, which they
// can only do if nothing here reads a clock, a random
// source, or the environment. The strategy's only inputs
// are the batch stream's own block times and curve state.
//
// Paper money only, 10 SOL start, ranked by net PnL after
// fees against holding cash, with guardrails of at least
// twenty coins round-tripped and max drawdown at most
// fifty percent. Nothing here touches a real wallet, a
// real order, or a network socket; the same code shape on
// a live account would need entirely different risk limits,
// and this edition makes no claim about live trading.
import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
