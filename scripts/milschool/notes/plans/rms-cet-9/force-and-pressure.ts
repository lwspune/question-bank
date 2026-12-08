/**
 * Reshape plan: RMS CET Class 9 "Force and Pressure" (7 q). Every key re-solved and agreed. da7efa19 carries a notice (push or pull not stated; grace), never featured. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Force, Pressure and Energy",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Force and Pressure",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["7be198de", "9f5c9437", "c41b8be3", "da7efa19", "f1c9c334", "aaaf2382", "8b910caf"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
