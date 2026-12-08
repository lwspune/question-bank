/**
 * Reshape plan: RMS CET Class 9 "Electricity and Magnetism" (6 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Electric Current and Magnets",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Electricity and Magnetism",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["cb3070e6", "6ad81fb5", "65281d92", "82f48a7a", "e3b2b58d", "498c94ef"],
  },
  expected: { [T.t0]: 6 },
  total: 6,
};

export default plan;
