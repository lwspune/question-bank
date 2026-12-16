/**
 * Reshape plan: AISSEE Class 6 "Order and Ranking" (9 q, 2020 and 2022-2026). Every key re-solved
 * and agreed. One page: places in a row, ranking puzzles, and putting words in a logical order.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { order: "Ranking and Logical Order" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Intelligence",
  chapter: "Order and Ranking",
  order: [T.order],
  byPrefix: {
    [T.order]: ["a5039348", "393160bd", "aa7e4f64", "74e32dc0", "ba32748a", "40f1fc9f", "a033d5b3", "380abc0a", "ef3b2960"],
  },
  expected: { [T.order]: 9 },
  total: 9,
};

export default plan;
