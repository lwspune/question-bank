import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Biodiversity and Conservation (16 q, 2023-2026), re-cut for /notes into two
 * pages: the patterns of biodiversity and why it matters; and its loss and conservation.
 * Every key re-derived 2026-12-16: all 16 agree.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Biodiversity and Conservation",
  order: ["Patterns and Importance of Biodiversity", "Loss and Conservation of Biodiversity"],
  bySubtopic: {
    "Patterns and Importance of Biodiversity": [
      "Species Numbers and Patterns of Biodiversity",
      "Importance of Species Diversity",
    ],
    "Loss and Conservation of Biodiversity": ["Loss of Biodiversity", "Biodiversity Conservation"],
  },
  expected: {
    "Patterns and Importance of Biodiversity": 7,
    "Loss and Conservation of Biodiversity": 9,
  },
  total: 16,
};
export default plan;
