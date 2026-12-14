import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Magnetism and Matter (9 q, 2023-2026): too thin for two pages, so its two
 * subtopics become one. Every key re-derived 2026-12-15: all 9 agree with NTA.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Magnetism and Matter",
  order: ["Bar Magnets, the Earth's Field and Magnetic Materials"],
  bySubtopic: {
    "Bar Magnets, the Earth's Field and Magnetic Materials": ["The Bar Magnet", "Magnetic Properties of Materials"],
  },
  expected: { "Bar Magnets, the Earth's Field and Magnetic Materials": 9 },
  total: 9,
};
export default plan;
