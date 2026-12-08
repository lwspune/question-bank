/**
 * Reshape plan: RMS CET Class 6 "Logical Statements" (6 q). Reshape plan: RMS CET Class 6 "Logical Statements" (6 q). Every key re-solved and agreed; no notices. One page: what must be true, then arranging clues in a table.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Statements and Arrangements",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Logical Statements",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["b06ea849", "10a13651", "5e19a66e", "d1d1df39", "ffbafd06", "372fa098"],
  },
  expected: { [T.t0]: 6 },
  total: 6,
};

export default plan;
