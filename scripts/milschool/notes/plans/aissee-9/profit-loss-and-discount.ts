/**
 * Reshape plan: AISSEE Class 9 "Profit, Loss and Discount" (16 q, 2020-2022 and 2024-2026). Every key
 * re-solved and agreed. Two pages (profit and loss, then discount and marked price), the bank's own two subtopics.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { profit: "Profit and Loss", discount: "Discount and Marked Price" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Profit, Loss and Discount",
  order: [T.profit, T.discount],
  byPrefix: {
    [T.profit]: ["8e81a576", "ca70b1b3", "697164fe", "871fefaf", "f563026e", "e44e7883", "b6a8d074", "f097295b", "30451e15", "7f74634e"],
    [T.discount]: ["37e55520", "7d67c360", "9609c99e", "b196a368", "856b088a", "eebaa279"],
  },
  expected: { [T.profit]: 10, [T.discount]: 6 },
  total: 16,
};

export default plan;
