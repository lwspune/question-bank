/**
 * Reshape plan: AISSEE Class 9 "Blood Relations" (5 q, 2020, 2021, 2022, 2026). Every key re-solved
 * and agreed. One page: following a chain of relations, then marking who is male or female and what
 * is certain.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { family: "Family Relations" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Blood Relations",
  order: [T.family],
  byPrefix: {
    [T.family]: ["411f47be", "70977314", "562791f3", "d7635f27", "0503c5ab"],
  },
  expected: { [T.family]: 5 },
  total: 5,
};

export default plan;
