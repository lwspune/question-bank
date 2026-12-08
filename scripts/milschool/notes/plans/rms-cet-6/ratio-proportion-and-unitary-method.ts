/**
 * Reshape plan: RMS CET Class 6 "Ratio, Proportion and Unitary Method" (13 q). Every key re-solved and agreed; no notices. Ratio and proportion, then the unitary method.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Ratio and Proportion",
  t1: "Unitary Method",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Ratio, Proportion and Unitary Method",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["24873dd7", "4783e95f", "eb37548b", "f85900e1", "9ab14960", "a97142cd", "cd1da55b", "d3bb9058", "fb82b4b5"],
    [T.t1]: ["8b7157b4", "be75a9fb", "af195c9b", "ab6674d2"],
  },
  expected: { [T.t0]: 9, [T.t1]: 4 },
  total: 13,
};

export default plan;
