/**
 * Reshape plan: RMS CET Class 9 "Conservation of Plants and Animals" (7 q). Every key re-solved and agreed. f3ffedc4 carries a notice (endemic and threatened both right; grace), never featured. 70fbba0d and 8ed31161 are the same question. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Conservation of Wildlife",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Conservation of Plants and Animals",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["88585b46", "f3ffedc4", "3e12a0e9", "70fbba0d", "982670b1", "8ed31161", "be85cbe0"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
