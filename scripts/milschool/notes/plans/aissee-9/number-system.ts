/**
 * Reshape plan: AISSEE Class 9 "Number System" (15 q, 2020-2022 and 2024-2026). Every key re-solved and
 * agreed. Two pages: divisibility, remainders and HCF/LCM first (the bank's two small HCF and LCM rows join
 * it), then digit puzzles (reversed digits and letter sums, which use the divisibility tests).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { divisibility: "Divisibility and Factors", puzzles: "Playing with Numbers" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Number System",
  order: [T.divisibility, T.puzzles],
  byPrefix: {
    [T.divisibility]: ["892f4917", "978f13a4", "62c01479", "aaafc0c6", "e8a48ff4", "cc99aed8", "6b886eca", "b47092b4", "0681ad63"],
    [T.puzzles]: ["d6d79423", "c110eec1", "269dc20c", "65122062", "369975f6", "8a47410d"],
  },
  expected: { [T.divisibility]: 9, [T.puzzles]: 6 },
  total: 15,
};

export default plan;
