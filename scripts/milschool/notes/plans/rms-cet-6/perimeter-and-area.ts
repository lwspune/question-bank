/**
 * Reshape plan: RMS CET Class 6 "Perimeter and Area" (6 q). Every key re-solved and agreed. Never featured: 3bc5a861 (asks for cm, options in metres; notice + grace).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { page: "Perimeter, Area and Tiles" } as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Perimeter and Area",
  order: [T.page],
  byPrefix: { [T.page]: ["5eebb4f3", "b68af784", "d0a15bd5", "3bc5a861", "942a6f89", "046d24d9"] },
  expected: { [T.page]: 6 },
  total: 6,
};

export default plan;
