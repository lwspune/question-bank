/**
 * Reshape plan: RMS CET Class 9 "Microorganisms" (12 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Microorganisms",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Microorganisms",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["025634af", "2f8548e8", "6ee22d06", "d29e2232", "df99f263", "2fa9a52c", "aa0fbd66", "578f1102", "60bf7335", "643f2c0e", "b8fca395", "cae07d7d"],
  },
  expected: { [T.t0]: 12 },
  total: 12,
};

export default plan;
