/**
 * Reshape plan: RMS CET Class 9 "Social Reform and the National Movement" (14 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Reform and the Freedom Struggle",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Social Science",
  chapter: "Social Reform and the National Movement",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["0223eb63", "f06c9f35", "c7b18db2", "9e0fe92e", "a5e50774", "c13b5662", "e8b5a12b", "c523e6f4", "1db701e8", "656808d1", "50a83f96", "995a9f63", "a9e0ce81", "e3984d4f"],
  },
  expected: { [T.t0]: 14 },
  total: 14,
};

export default plan;
