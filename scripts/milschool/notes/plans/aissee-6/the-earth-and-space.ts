/**
 * Reshape plan: AISSEE Class 6 "The Earth and Space" (8 q, 2020, 2022, 2024-2026). Every key re-solved.
 * One page: the planets, the Earth's lines and movements, and natural disasters.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { planets: "Planets and the Earth" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "General Knowledge",
  chapter: "The Earth and Space",
  order: [T.planets],
  byPrefix: {
    [T.planets]: ["3fb79655", "a72f4ce6", "6219238b", "539c0d47", "42702a2a", "b51774a1", "df1a873c", "85dedebc"],
  },
  expected: { [T.planets]: 8 },
  total: 8,
};

export default plan;
