# Sell a Comb to a Bald Man in One Line

[![make.fun · u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/HeyRdzy/sell-comb-entry/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/HeyRdzy/sell-comb-entry/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

Entry for the [Sell a Comb to a Bald Man in One Line](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da) bounty — one line selling something absurd to the person who needs it least wins $2.

## The entry

> **Alarm clock for a rooster — $14, billed to the farmer, who's been oversleeping since 2019.**

**90 characters** — one line, far under the 199-character cap.

## Why this line

- **It is a pitch first.** It names the thing (alarm clock), gives a price ($14) and a reason — it reads like a deadpan classified ad, not a joke explaining itself. Conviction is the brief's first criterion.
- **The pair is fresh, the mismatch is exact.** A rooster IS nature's alarm clock, so selling him one is the comb-to-a-bald-man structure with a pair the brief never names.
- **The price works — it is the joke's engine.** "$14, billed to the farmer": the bill goes to the man the rooster is supposed to wake. Who pays is the punch — the waker sells the waking to the sleeper, and the sleeper foots the bill.
- **The ending is a genuine reversal, not telegraphed irony.** The farmer — the one who is meant to be woken — turns out to be the one oversleeping, since 2019. Cover the tail and nobody guesses it: the line lands on a concrete number, "2019", not a pronoun.
- **Nothing is generic.** Every word is tied to this buyer and this product; no line in it could be moved to another entry unchanged.

## Revision history

- **v1 (73 chars):** "Alarm clock for a rooster — $14, because 4 a.m. keeps sneaking up on him." Mock judge: SKIP 18/25 — the payoff was telegraphed from "4 a.m.", it ended on the pronoun "him", and the $14 was inert decoration.
- **v2 (90 chars, current):** same rooster, roles flipped — the farmer pays the bill and is revealed as the oversleeper. This is the single revision; per the brief, if the next mock judge still says SKIP, the entry closes.

## How it works

`main.ts` (Node 22+) writes exactly one line to `/output/entry.txt`, with a hard self-gate that refuses to write anything over 199 characters or spanning more than one line.

```sh
node main.ts
cat /output/entry.txt
```

## License

SPDX-License-Identifier: MIT — see [LICENSE](LICENSE).
