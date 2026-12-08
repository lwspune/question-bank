/**
 * Reshape plan: RMS CET Class 9 "Crop Production and Management" (9 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Crop Production",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Crop Production and Management",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["378a971d", "b5541e2a", "eaa68d92", "c6a88b6f", "c7156a57", "c818ebeb", "f4ef6083", "5838788e", "f6705feb"],
  },
  expected: { [T.t0]: 9 },
  total: 9,
};

export default plan;
