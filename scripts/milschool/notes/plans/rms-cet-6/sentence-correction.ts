/**
 * Reshape plan: RMS CET Class 6 "Sentence Correction" (9 q). Every key re-solved and agreed; no notices. One page: blanks in a passage, then spotting errors.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Blanks and Errors",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "English",
  chapter: "Sentence Correction",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["a472f6bb", "7a50bf62", "1d78315e", "950543c7", "b13d2e42", "24ef4475", "5221b20a", "ff0a3afb", "0c154c23"],
  },
  expected: { [T.t0]: 9 },
  total: 9,
};

export default plan;
