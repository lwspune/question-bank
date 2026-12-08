/**
 * Reshape plan: RMS CET Class 9 "Vocabulary" (11 q). Every key re-solved and agreed. Notes written in Hindi. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Shabd Bhandar",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Hindi",
  chapter: "Vocabulary",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["18723a08", "6a142e98", "97bcd151", "a55dd507", "a5dbeb8e", "f85db4fc", "e8cce452", "756da241", "afe58e60", "b651959c", "ee3c4e99"],
  },
  expected: { [T.t0]: 11 },
  total: 11,
};

export default plan;
