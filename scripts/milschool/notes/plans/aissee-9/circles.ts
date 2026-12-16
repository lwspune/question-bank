/**
 * Reshape plan: AISSEE Class 9 "Circles" (5 q, 2021, 2024 and 2025). Every key re-solved and agreed.
 * One page: the circumference (steps round a garden), and the area with the change from one to the other
 * (area from the circumference, radius from the area, a wire bent into a circle or a square).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { area: "Circumference and Area" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Circles",
  order: [T.area],
  byPrefix: {
    [T.area]: ["4530cef1", "7ab8caf2", "81877d44", "a0353bc6", "f84b7741"],
  },
  expected: { [T.area]: 5 },
  total: 5,
};

export default plan;
