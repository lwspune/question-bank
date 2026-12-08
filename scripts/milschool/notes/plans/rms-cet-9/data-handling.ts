/**
 * Reshape plan: RMS CET Class 9 "Data Handling" (13 q). Every key re-solved and agreed. 68db6dbc prints 1 for the lower limit l (stem typo), so it is not featured. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Data Handling",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Data Handling",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["68db6dbc", "8b77efde", "8febf539", "bb267c7a", "d4b1a9ce", "de97391e", "aec7b15f", "b1758845", "b1d20920", "d0c483b7", "965d7f7d", "9ac2b694", "ac6bba33"],
  },
  expected: { [T.t0]: 13 },
  total: 13,
};

export default plan;
