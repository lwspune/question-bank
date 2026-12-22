/**
 * Reshape plan: RRB NTPC Undergraduate Reasoning "Mathematical Operations" (56 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 56 stems and solutions (2026-12-22); every key solved again and every one stands. The
 * ingest used four subtopics. "Symbol Substitution" (36) keeps its name and rows: rewrite each sign
 * or letter by its stated meaning, then BODMAS (sign-for-sign codes, letter codes, a ? on the right
 * side, and "which option gives N"). "Value After Interchanging Signs" (15), "Interchanging Two
 * Signs" (1: ba522fd0, a swap of + with divide and minus with times, then evaluate) and
 * "Interchanging Signs and Numbers" (4: which two numbers to swap) are all one move, an
 * interchange followed by BODMAS, and together make 20 rows, so they share one page under the
 * existing name "Interchanging Signs and Numbers". Teaching order: substitution first (it teaches
 * BODMAS), then the swaps.
 * Never featured: none needed (no row carries a Note, no key disputed).
 * No PRIVATE rows: the transcripts hold exactly 56 blocks for this chapter.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  subst: "Symbol Substitution",
  swaps: "Interchanging Signs and Numbers",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  chapter: "Mathematical Operations",
  subject: "Reasoning",
  order: [T.subst, T.swaps],
  byPrefix: {
    [T.subst]: [
      // letter codes, BODMAS left to right (20)
      "102ba51c", "1c593b00", "1de2399d", "22f59758", "2e72a56d", "3aa550cb", "4d56af3e",
      "4fd5de38", "546ee01e", "565b6be8", "5c42105e", "5f13b2fb", "61bf3e33", "71629dfb",
      "a3ccc3b8", "b64c82cb", "d00f7eb8", "de07ce3e", "fd1e3b33", "fffe1080",
      // sign-for-sign codes (10)
      "0268b488", "1617b2f8", "1dff59d9", "24228cb5", "3a9f9952", "3b5c0cf8", "64852de3",
      "9f278c9a", "bc21c345", "c0b9c833",
      // ? on the right side, or which option gives a value (6)
      "230dd44e", "30da5997", "94228962", "f9aad36e", "6ec5df79", "b8c3f188",
    ],
    [T.swaps]: [
      // plus with minus, times with divide (13)
      "1867d68f", "1e18d156", "4a7bad52", "5293e24c", "5add1531", "7828f824", "7868ff4d",
      "852cea30", "9abc3a9f", "a5900c6a", "b1b65c87", "ece308aa", "f0d57455",
      // swaps across the levels (3)
      "6ed061c6", "c7f45ba0", "ba522fd0",
      // which two numbers to interchange (4)
      "0bedf253", "4177e3ab", "7504fd7e", "8eb42938",
    ],
  },
  expected: {
    [T.subst]: 36,
    [T.swaps]: 20,
  },
  total: 56,
};

export default plan;
