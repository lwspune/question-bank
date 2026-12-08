/**
 * Reshape plan: RMS CET Class 9 "Cell: Structure and Functions" (10 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Cell Structure",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Cell: Structure and Functions",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["3a13b22f", "4a54b31c", "6993cb3e", "98af10c7", "6196a7ee", "66dc451a", "8703087d", "97c8997f", "30b4f030", "eecbd73d"],
  },
  expected: { [T.t0]: 10 },
  total: 10,
};

export default plan;
