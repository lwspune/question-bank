import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Organisms and Populations (8 q, 2023-2026), re-cut for /notes into two pages:
 * population attributes and growth; and population interactions.
 * Every key re-derived 2026-12-16: all 8 agree.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Organisms and Populations",
  order: ["Age Pyramids and Population Growth", "Interactions Between Species"],
  bySubtopic: {
    "Age Pyramids and Population Growth": ["Population Attributes", "Population Growth"],
    "Interactions Between Species": ["Population Interactions"],
  },
  expected: {
    "Age Pyramids and Population Growth": 4,
    "Interactions Between Species": 4,
  },
  total: 8,
};
export default plan;
