/**
 * Reshape plan: RMS CET Class 6 "Profit and Loss" (7 q). Every key re-solved and agreed; one page (profit and loss, back to the cost price, discount).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Profit, Loss and Discount",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Profit and Loss",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["58edcdcc", "f2e8a43a", "f521e65c", "90d4cbde", "db5c3e7f", "916f7643", "e66d1251"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
