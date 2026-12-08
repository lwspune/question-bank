/**
 * Reshape plan: RMS CET Class 9 "Sentence Arrangement" (7 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Rearranging Sentences",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "English",
  chapter: "Sentence Arrangement",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["3ba74918", "43b36649", "730dcf0e", "8a3a3699", "f5c63042", "56960d50", "74779a5f"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
