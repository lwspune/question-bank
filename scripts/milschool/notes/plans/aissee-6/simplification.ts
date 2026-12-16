/**
 * Reshape plan: AISSEE Class 6 "Simplification" (11 q, 2020 and 2022-2026). Every key re-solved and
 * agreed; two pages (the order of operations with brackets and word sums; then splitting a product,
 * a² − b² and square roots).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { order: "Order of Operations", shortcuts: "Shortcuts and Square Roots" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Simplification",
  order: [T.order, T.shortcuts],
  byPrefix: {
    [T.order]: ["5b043efd", "c47ca863", "b0103c07", "6e429377", "11bc20f7", "f9675950", "87c6de15"],
    [T.shortcuts]: ["fce666b4", "78cd3e1b", "88582ed3", "c6369090"],
  },
  expected: { [T.order]: 7, [T.shortcuts]: 4 },
  total: 11,
};

export default plan;
