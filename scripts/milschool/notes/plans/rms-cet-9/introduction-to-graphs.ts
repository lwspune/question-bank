/**
 * Reshape plan: RMS CET Class 9 "Introduction to Graphs" (5 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Graphs and Linear Equations",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Introduction to Graphs",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["d9805c9e", "f25876b3", "44629af4", "9b9a295e", "f215eaaf"],
  },
  expected: { [T.t0]: 5 },
  total: 5,
};

export default plan;
