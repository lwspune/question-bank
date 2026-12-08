/**
 * Reshape plan: RMS CET Class 9 "Combustion and Flame" (7 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Combustion and Fuels",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Combustion and Flame",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["4a2220c2", "4bb1704f", "779c0f52", "893b2215", "a482a4aa", "e647989a", "811136dc"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
