/**
 * Reshape plan: AISSEE Class 6 "Percentage" (13 q, 2020 and 2023-2026). Every key re-solved and agreed;
 * two pages (a percentage of a number and the number from its percentage; then writing one amount as a
 * percentage of another, including a rise in price).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { of: "Percentage of a Number", percent: "Writing as a Percentage" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Percentage",
  order: [T.of, T.percent],
  byPrefix: {
    [T.of]: ["cadf2f2b", "af92be02", "b2f0c3db", "ffec5c50", "b291a430", "a4393382", "48897a79"],
    [T.percent]: ["8d60661b", "7a5b86e0", "fb67c47e", "6508bd3f", "8ce16bf8", "97a01d20"],
  },
  expected: { [T.of]: 7, [T.percent]: 6 },
  total: 13,
};

export default plan;
