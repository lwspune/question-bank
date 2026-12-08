/**
 * Reshape plan: RMS CET Class 6 "Alphabet Test" (10 q). Reshape plan: RMS CET Class 6 "Alphabet Test" (10 q). Every key re-solved and agreed; no notices. Dictionary order, then letters and positions.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Dictionary Order",
  t1: "Letters and Positions",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Alphabet Test",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["a437a0a4", "c87a558d", "0ecf032d", "dc28ca1c", "e4fc2f5f", "a1f9f93a"],
    [T.t1]: ["ee24aa3c", "b6347c1f", "ce23ebcf", "4de7f125"],
  },
  expected: { [T.t0]: 6, [T.t1]: 4 },
  total: 10,
};

export default plan;
