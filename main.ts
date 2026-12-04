// Sell a Comb to a Bald Man in One Line — make.fun bounty
// Writes exactly one sales line to /output/entry.txt.
//
// The line: "Alarm clock for a rooster — $14, because 4 a.m. keeps sneaking up on him."
// (73 chars)
//
// Two beats, dead straight. Beat 1 is the absurd pair itself: a rooster IS
// nature's alarm clock, so selling him one is the comb-to-a-bald-man
// mismatch with a fresh pair, plus a real price ($14) so it reads as an
// offer, not a joke explaining itself. Beat 2 is the payoff, and the
// number is saved for it: 4 a.m. — the very hour that defines the rooster —
// keeps sneaking up ON HIM. The timekeeper is time's victim; the premise
// escalates instead of being denied. The laugh lands in the last words,
// and every word earns its place inside 199 characters.
//
// Revision (tested after first run, kept the line): two alternate tails
// were weighed — "...because 4 a.m. keeps showing up first." (ends on a
// content word, but "first" needs a half-beat to parse) and "...because
// 4 a.m. keeps ambushing him." (punchier verb, but ends on the pronoun).
// "Keeps sneaking up on him" won: instant-visual, no parse lag, and the
// ongoing "keeps" makes the humiliation happen every morning.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Alarm clock for a rooster — $14, because 4 a.m. keeps sneaking up on him.";

// Hard gate: the competition allows at most 199 characters on one line.
// Refuse to write anything invalid rather than emit a losing entry.
if ([...LINE].length > 199 || LINE.includes("\n")) {
  throw new Error(`Line fails the gate: ${[...LINE].length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n");
