/**
 * Reshape plan: RMS CET Class 6 "Blood Relations" (15 q). Reshape plan: RMS CET Class 6 "Blood Relations" (15 q). Every key re-solved and agreed. Notices on cd22af57 (two answers fit), 159cf3cd (gender from the name) and 833b3911 (no option fits as printed); none featured. Relations from statements, then family puzzles.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Relations from Statements",
  t1: "Family Puzzles",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Blood Relations",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["e413126e", "f288dac6", "da8cbe8f", "159cf3cd", "b057906c", "019748b6", "86e09608", "3f1200f1", "3d7109a1", "cd22af57", "833b3911"],
    [T.t1]: ["a542f859", "d1b762a4", "ed195d7f", "f424bf39"],
  },
  expected: { [T.t0]: 11, [T.t1]: 4 },
  total: 15,
};

export default plan;
