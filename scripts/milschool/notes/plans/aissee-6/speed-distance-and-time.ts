/**
 * Reshape plan: AISSEE Class 6 "Speed, Distance and Time" (10 q, 2020 and 2022-2026). Every key re-solved
 * and agreed; one page (the formula, changing units, and a speed that changes over the same distance or time).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { speed: "Speed and Distance" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Speed, Distance and Time",
  order: [T.speed],
  byPrefix: {
    [T.speed]: ["3cfc8e5d", "6ea2ba75", "3aaff967", "45c5810e", "5c8ac69b", "f1808274", "9d3ea970", "9fd135fc", "48bbaca1", "f5fcd24a"],
  },
  expected: { [T.speed]: 10 },
  total: 10,
};

export default plan;
