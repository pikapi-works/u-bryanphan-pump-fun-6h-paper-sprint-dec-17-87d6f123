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

## Risks of the fatter runner, stated plainly

A 50% runner gives back more in the windows where the pop
was the whole move. Some editions that would have posted a
small positive under an 85% bank will post near zero or
negative under this one, and a negative book fails the
above-cash qualification just as surely as a mid-field
positive fails to reach the paid places. That trade is
accepted on purpose: the qualification only matters if the
book is also near the top, and the settled boards show a
protected book is never near the top.

The second risk is fee drag. A runner that round-trips
through the trailing stop pays curve fees on a slice twice
the size of the old 15% runner, and in a choppy window
several runners can each pay that toll. The mid tier at
+50% and the 2x/5x sell-downs exist partly to convert
runner value into cash before the trail has to, which
limits how much of a genuine move is ever sold at the
trail price.

The third risk is misreading the result. One six-hour
window is one draw from a fat-tailed distribution; a win
would not prove 0.50 is optimal and a loss would not prove
0.85 was right. What one window can show is the shape:
whether the book's return distribution now has a tail in
the range the paid places require, or whether entry
breadth — the winners' hundreds of fills against our
dozens — is the binding constraint to move next.

## Reading the next board

When this edition settles, three numbers decide the next
lever. First, rank against field size: inside the top one
percent means the shape is close and tuning is worthwhile;
another mid-field finish means shape was never the binding
constraint. Second, return against the tenth-place return:
the gap to the last paid place is the honest distance,
not the gap to first. Third, fills and distinct mints
against the winners': if they again trade five times our
breadth, entry filters widen next, whatever the bank did.

A small positive return with a fat runner that gave back
would argue for a tighter trail, not a bigger bank. A
negative return with no runner ever reaching the mid tier
would argue the entries, not the exits, are selecting
launches that pop once and die. A top-ten finish would
argue for leaving everything alone and letting the same
shape draw again, because one window cannot distinguish
a good shape from a lucky draw.

## Why not bank a quarter instead

A 25% bank would fatten the tail further, but it also
makes finishing above cash depend almost entirely on
runners surviving their trails. The Dec-15 winners kept
selective momentum books, not lottery books: hundreds of
fills, wide mint coverage, drawdowns that stayed bounded.
Half banked keeps this edition in that family while still
doubling-plus the runner the old shape allowed. If the
shape proves close, the bank can walk down in steps;
jumping straight to a quarter would confound the read.

In short: protect the qualification with half, buy the
tail with the other half, and let the settled board —
not the theory that produced four mid-field finishes —
decide whether the next lever is breadth or the trail.
That is the whole edition: one lever, honestly measured.

## Determinism

No clock beyond the batch stream, no randomness, no I/O,
tie-broken candidate ordering; two runs emit identical
orders, as the grader's two executions require.
