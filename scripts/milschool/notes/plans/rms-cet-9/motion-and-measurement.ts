/**
 * Reshape plan: RMS CET Class 9 "Motion and Measurement" (6 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Motion and Measurement",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Motion and Measurement",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["4e3d2778", "e8a25128", "5bb3e489", "a6b26c3b", "3c0442f8", "c0da46cd"],
  },
  expected: { [T.t0]: 6 },
  total: 6,
};

export default plan;
