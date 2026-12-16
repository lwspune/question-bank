/**
 * Reshape plan: AISSEE Class 6 "Lines and Angles" (28 q, 2020 and 2022-2026). Every key re-solved and
 * agreed (the nine figure rows checked against their figures). Three pages: lines and the types of
 * angle, complementary and supplementary angles, and angles on a straight line where lines cross.
 * 7a6d7676 carries a notice (the measures to match are not printed); placed, never featured.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  types: "Lines and Types of Angles",
  pairs: "Complementary and Supplementary Angles",
  straight: "Angles on a Straight Line",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Lines and Angles",
  order: [T.types, T.pairs, T.straight],
  byPrefix: {
    [T.types]: ["d6db2aa0", "d989f694", "5b998c3b", "6b18728d", "a321c891", "92dfe9f8", "bfb19304", "7a6d7676", "4970c670", "8c51b2f8", "0a2f07df", "8733d5f7", "946832ab"],
    [T.pairs]: ["a22472ea", "c5fd0562", "e7bb8e0a", "87820d23", "fbb689a3", "e75bd23a", "b9808fdc", "bf7989f8", "4500abba", "69d80052"],
    [T.straight]: ["bcd968b3", "99509058", "e75ce1cc", "8e7d74a3", "fb5e3d1b"],
  },
  expected: { [T.types]: 13, [T.pairs]: 10, [T.straight]: 5 },
  total: 28,
};

export default plan;
