/**
 * Reshape plan: RMS CET Class 6 "Fractions and Decimals" (15 q). Every key re-solved and agreed; no notices. Fractions (meaning, equivalence, comparing, adding) then decimals (place value, converting, multiplying).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Fractions",
  t1: "Decimals",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Fractions and Decimals",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["49499e10", "2d845679", "d9dee06c", "c1ea6174", "943ccfe7", "09392d85", "918959fc", "c58043cb", "40635bf3"],
    [T.t1]: ["38e22ae1", "aa746ecc", "87e29426", "f798991d", "fa19bb4b", "07c5b533"],
  },
  expected: { [T.t0]: 9, [T.t1]: 6 },
  total: 15,
};

export default plan;
