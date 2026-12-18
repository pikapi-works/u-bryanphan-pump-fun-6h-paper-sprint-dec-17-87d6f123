# Design notes — Dec-17 pump edition

Written 2026-12-18, after the Dec-15 edition settled.

## The new evidence

Dec-15 settled: ours 406/3581, return +1.52%, 69 fills.
Top three: +153% (388 fills), +102% (188 fills), +85%
(540 fills), all selective momentum with wide distinct-mint
coverage. Earlier settled editions: 598/3650, 696/3510,
1272/3221 — all mid-field, all banking 70-85% at +18%.

## The reversal

Banking most of the first pop was defended as protecting
realised profit and the above-cash qualification. The
settled board refutes the premise: at ten paid places out
of thousands, a protected +1.5% pays the same $0 as a
small loss. The prize lives in the right tail — a runner
that graduates — and an 85% bank leaves only 15% of the
position in that tail.

So this edition reverses one lever: bankShare 0.85 -> 0.50.
Half still realises at +18%, which keeps finishing above
cash reachable per coin; half rides the breakeven stop and
55% trailing stop through the +50%, 2x and 5x tiers.

## What stays, and why

Entry filters (4-9 distinct outside buyers, 0.42 SOL net
inflow floor, creator not sold, reserve band, four-slot
window), hard stop -26%, creator-sell exit, eleven-slot
time stop, sizing caps and guardrail probes are unchanged.
One lever at a time: if the fatter runner still misses the
paid places, the next change is entry selectivity toward
the winners' fill counts, not another bank tweak.

## Determinism

No clock beyond the batch stream, no randomness, no I/O,
tie-broken candidate ordering; two runs emit identical
orders, as the grader's two executions require.
