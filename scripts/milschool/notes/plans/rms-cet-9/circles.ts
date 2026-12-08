/**
 * Reshape plan: RMS CET Class 9 "Circles" (10 q). Every key re-solved and agreed; 90528370's figure viewed (B on the major arc). One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Circles",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Circles",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["3c7a9f38", "da13b643", "dc9742bf", "ed3abb77", "fde5cfcd", "5016b957", "542ac805", "90528370", "9ea8f74a", "efec6b0d"],
  },
  expected: { [T.t0]: 10 },
  total: 10,
};

export default plan;
