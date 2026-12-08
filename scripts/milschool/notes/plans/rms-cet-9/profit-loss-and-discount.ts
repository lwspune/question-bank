/**
 * Reshape plan: RMS CET Class 9 "Profit, Loss and Discount" (8 q). Every key re-solved and agreed (marked price 500; with tax 1653.75 rounds to 1654). One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Profit, Loss, Discount and Tax",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Profit, Loss and Discount",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["aadd5a39", "e27518ce", "30e71573", "755b85fa", "b2d146f3", "4df1ec48", "a1908446", "d6e02c9b"],
  },
  expected: { [T.t0]: 8 },
  total: 8,
};

export default plan;
