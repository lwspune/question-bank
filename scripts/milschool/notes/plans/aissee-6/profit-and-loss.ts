/**
 * Reshape plan: AISSEE Class 6 "Profit and Loss" (9 q, 2020 and 2022-2026). Every key re-solved and agreed;
 * one page (profit and loss percent, several items or an extra cost, and the cost price from the selling price).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { price: "Cost and Selling Price" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Profit and Loss",
  order: [T.price],
  byPrefix: {
    [T.price]: ["70068ce6", "c892dac2", "78097afe", "ac5b68da", "f6a685b0", "52459eb5", "d8f9001b", "9a506787", "ac0c216b"],
  },
  expected: { [T.price]: 9 },
  total: 9,
};

export default plan;
