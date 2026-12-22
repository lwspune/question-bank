/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Mathematical Operations" (64 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 64 stems and solutions (2026-12-22) and solved every key by hand: all 64 keys stand and no
 * solution opens with a Note. The ingest filed the rows under six subtopics, two of them tiny (Signs to
 * Balance an Equation 3, Interchanging Two Signs 1). CHSL has about a fifth of CGL's rows, so the cut is
 * broader and is made by what the student does: rewrite every sign by a given key (letters, symbols or
 * other signs, including the two bracketed sign-to-sign rows the ingest filed under interchanging);
 * work out a row after signs or numbers are swapped; test options until an equation is true (which swap,
 * which equation fails after a swap, which signs fill the blanks); and find a hidden rule from worked
 * examples.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  subst: "Symbol Substitution",
  value: "Value After an Interchange",
  makeTrue: "Making an Equation True",
  hidden: "Hidden Operation Rules",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Mathematical Operations",
  subject: "Reasoning",
  order: [T.subst, T.value, T.makeTrue, T.hidden],
  byPrefix: {
    [T.subst]: [
      "019af8b7", "04e68555", "754ee085", "77e80b01", "8314a28c", "8af9a9ab", "d5492797", "d785e2f2",
      "873b4ca4", "b16b90c6",
      "51fb5d76", "78f2e3ee", "847df5fd", "a16f7b12", "b0b0242d", "dbc146ff", "f7d2e6d4",
      "37dd57ca", "4ae8de92", "9eaf6f12", "ff13b081", "a2faf620", "d3800e9d",
      "078de502", "8e5ea786", "95c944a3", "2d13e444",
    ],
    [T.value]: [
      "2d65bb49", "310425df", "3b392a62", "3ff8ba20", "43911aec", "48389181", "83193a60", "9fe0cc06",
      "b38bd89c", "bdf071c1", "e6fe5a67", "fa8ae86a", "c5011761",
      "1bbb310d", "872a6417", "8c958a8f", "dd4c1446",
    ],
    [T.makeTrue]: [
      "5b0f6eb6", "66b2f668", "6956fbf1", "be6c97d5", "f3dcfa55", "2540187b",
      "4727138e", "5554d578", "7cddc592", "f06a3f3f",
      "05c15860", "44b9f5e5", "4729c593",
    ],
    [T.hidden]: [
      "816706d8", "afa69e89", "fc38aa53",
      "1d58d361", "4aa447cf", "b02fb864", "c6470966",
    ],
  },
  expected: {
    [T.subst]: 27,
    [T.value]: 17,
    [T.makeTrue]: 13,
    [T.hidden]: 7,
  },
  total: 64,
};

export default plan;
