/**
 * Reshape plan: AISSEE Class 9 "Percentage" (6 q, 2020, 2021 and 2024-2026). Every key re-solved and agreed.
 * One page: a percent of a quantity and the whole from a part, then percent more or less, percentages of
 * what is left, and two groups taken together.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { percent: "Percentage Problems" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Percentage",
  order: [T.percent],
  byPrefix: {
    [T.percent]: ["4839f664", "41f13fc9", "afb91435", "d6043970", "fd4af71a", "f1b19097"],
  },
  expected: { [T.percent]: 6 },
  total: 6,
};

export default plan;
