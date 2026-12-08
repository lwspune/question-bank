/**
 * Reshape plan: RMS CET Class 9 "Light" (9 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Light",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Light",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["8885d12a", "a5452ba3", "d7b5e86b", "e6844fb8", "efa9edc8", "48a98ecf", "65560c9a", "c8762c50", "e69d3a0d"],
  },
  expected: { [T.t0]: 9 },
  total: 9,
};

export default plan;
