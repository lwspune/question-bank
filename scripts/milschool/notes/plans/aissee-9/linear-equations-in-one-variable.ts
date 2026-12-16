/**
 * Reshape plan: AISSEE Class 9 "Linear Equations in One Variable" (13 q, 2020, 2022 and 2024-2026).
 * Every key re-solved and agreed. Three pages: writing and solving an equation (numbers, digits,
 * fractions), sharing a total and mixed groups, then age problems.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  numbers: "Numbers and Equations",
  parts: "Sharing and Groups",
  ages: "Age Problems",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Linear Equations in One Variable",
  order: [T.numbers, T.parts, T.ages],
  byPrefix: {
    [T.numbers]: ["a81cc7f1", "c5654ad6", "cc4889b4", "7e2fc168"],
    [T.parts]: ["de538bc9", "a0042361", "a449a9f7", "3cde6773", "5fb1d4d8"],
    [T.ages]: ["5595ec34", "a719355f", "e51b225a", "d99ce822"],
  },
  expected: { [T.numbers]: 4, [T.parts]: 5, [T.ages]: 4 },
  total: 13,
};

export default plan;
