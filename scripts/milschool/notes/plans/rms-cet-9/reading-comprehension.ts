/**
 * Reshape plan: RMS CET Class 9 "Reading Comprehension" (18 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Reading Passages and Poems",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "English",
  chapter: "Reading Comprehension",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["1a473792", "3116af79", "7c65e418", "81bab53e", "c5103efb", "477917ae", "8014dcf5", "b954b3cb", "d1e8e2d7", "f498a9ec", "133638c6", "49ed18df", "ed58200b", "46c0b6ab", "4b9c8c89", "566b3218", "ea47b40a", "efb953b7"],
  },
  expected: { [T.t0]: 18 },
  total: 18,
};

export default plan;
