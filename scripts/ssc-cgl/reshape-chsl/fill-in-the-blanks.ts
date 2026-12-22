/**
 * Reshape plan: SSC CHSL Tier I English "Fill in the Blanks" (13 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 13 rows (2026-12-22, notes wave). Every row already sits in one subtopic, "Sentence
 * Fill-in-Blanks", and every row is settled the same way (read the slot, strike options on grammar,
 * then on the word that partners the neighbours, then on the clue and shade of meaning), so the
 * chapter is one page and nothing moves. The concepts split the rows by what decides the blank.
 * No row carries a Note. The CHSL transcripts hold 13 rows of this chapter, the same as the PUBLIC
 * dump, so no PRIVATE row is expected; if the real dry run names one, file it here.
 */
import type { ReshapePlan } from "../reshape";

const T = { blanks: "Sentence Fill-in-Blanks" } as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "English",
  chapter: "Fill in the Blanks",
  order: [T.blanks],
  byPrefix: {
    [T.blanks]: [
      "38194dce", "41221464", "b2b964de",
      "060400b5", "0aa8e4ed", "255da1a4", "5578f015", "c17c85e2",
      "332e3f73", "c544011f", "d9ea9f7e",
      "2d026f40", "336fa505",
    ],
  },
  expected: { [T.blanks]: 13 },
  total: 13,
};

export default plan;
