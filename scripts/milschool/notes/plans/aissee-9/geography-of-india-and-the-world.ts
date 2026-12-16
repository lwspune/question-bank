/**
 * Reshape plan: AISSEE Class 9 "Geography of India and the World" (5 q, 2021 and 2024-2026). Every key re-solved
 * and agreed. One page: the landforms of India, and the deserts and grasslands of the world.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { places: "Places of India and the World" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Social Science",
  chapter: "Geography of India and the World",
  order: [T.places],
  byPrefix: {
    [T.places]: ["dc502e3f", "9f276ca1", "8f4baa6f", "555b50ef", "607a4e46"],
  },
  expected: { [T.places]: 5 },
  total: 5,
};

export default plan;
