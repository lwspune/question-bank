/**
 * Reshape plan: RMS CET Class 6 "Non-Verbal Reasoning" (15 q). Reshape plan: RMS CET Class 6 "Non-Verbal Reasoning" (15 q). Featured keys checked against their figures (c59f36e6, 68b78ae6, d28f3b63) or NIELIT's final key (ad1c1c65, 527b24d7); the folding concept features nothing (2022 print too faint to confirm). Mirror and water images, cubes, counting and folding, then patterns and embedded figures.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Mirror and Water Images",
  t1: "Cubes, Counting and Folding",
  t2: "Pattern Completion and Embedded Figures",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Non-Verbal Reasoning",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["760c9356", "c3002255", "44d683bc", "ad1c1c65", "7e46c904"],
    [T.t1]: ["c59f36e6", "f86c066e", "68b78ae6", "373ba7ab", "f3cf7353"],
    [T.t2]: ["73013b38", "5ea7c7e8", "527b24d7", "18b9f83a", "d28f3b63"],
  },
  expected: { [T.t0]: 5, [T.t1]: 5, [T.t2]: 5 },
  total: 15,
};

export default plan;
