/**
 * Reshape plan: RMS CET Class 6 "Simple Interest" (5 q, 2022-2025). Every key re-solved and agreed;
 * one page (the formula, then finding the rate or the time).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { interest: "Interest, Rate and Time" } as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Simple Interest",
  order: [T.interest],
  byPrefix: { [T.interest]: ["01d40f26", "6a4eb767", "81d8ad5f", "176ae7ca", "414ccc34"] },
  expected: { [T.interest]: 5 },
  total: 5,
};

export default plan;
