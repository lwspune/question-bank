/**
 * Reshape plan: AISSEE Class 6 "Simple Interest" (10 q, 2020 and 2023-2026). Every key re-solved and agreed;
 * one page (the interest, the amount paid back, and working back to the sum or the time).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { interest: "Interest and Amount" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Simple Interest",
  order: [T.interest],
  byPrefix: {
    [T.interest]: ["57812efa", "de492ea3", "a4ae7f45", "b19eb289", "825fa0a0", "a9d2b5b7", "662df885", "864e02c7", "500f7c4c", "7adf634b"],
  },
  expected: { [T.interest]: 10 },
  total: 10,
};

export default plan;
