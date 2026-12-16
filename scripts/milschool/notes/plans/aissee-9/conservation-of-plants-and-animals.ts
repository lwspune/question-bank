/**
 * Reshape plan: AISSEE Class 9 "Conservation of Plants and Animals" (7 q, 2020, 2021, 2024, 2025, 2026). Every key re-solved and agreed.
 * One page: biodiversity and protected areas, and resources and interactions between organisms.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { biodiversity: "Biodiversity and Its Protection" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Conservation of Plants and Animals",
  order: [T.biodiversity],
  byPrefix: {
    [T.biodiversity]: ["690abd3a", "7e50d260", "3976cfb3", "aab0a6a7", "a567c242", "e4bc09c1", "ef60a47a"],
  },
  expected: { [T.biodiversity]: 7 },
  total: 7,
};

export default plan;
