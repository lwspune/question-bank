/**
 * Reshape plan: RMS CET Class 9 "Geography of India and the World" (9 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "India and the World",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Social Science",
  chapter: "Geography of India and the World",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["7b7f6605", "a0ae9dc7", "a898cf96", "c898b33b", "e9277f44", "eaa4d224", "ed227a0b", "be66f0eb", "e33db233"],
  },
  expected: { [T.t0]: 9 },
  total: 9,
};

export default plan;
