/**
 * Reshape plan: RMS CET Class 9 "Sentence Correction" (12 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Right Word, Right Place",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "English",
  chapter: "Sentence Correction",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["3ac13b6c", "84611a1a", "aeb2344b", "cb190bc9", "f629ba63", "0f033b94", "3be4d685", "a73daa2e", "68ef65e0", "8056543f", "c3cf72a5", "fcc81ec0"],
  },
  expected: { [T.t0]: 12 },
  total: 12,
};

export default plan;
