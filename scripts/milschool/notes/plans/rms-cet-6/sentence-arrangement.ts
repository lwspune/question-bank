/**
 * Reshape plan: RMS CET Class 6 "Sentence Arrangement" (7 q). Every key re-solved and agreed; no notices. One page: jumbled words, then choosing the correct order.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Word Order",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "English",
  chapter: "Sentence Arrangement",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["ee29f6ce", "77c11c0b", "c91c36bf", "d7d56806", "faac59a2", "05cc23fe", "28aeb9eb"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
