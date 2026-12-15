import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Ecosystem (13 q, 2023-2026), re-cut for /notes into two pages: productivity and
 * decomposition; and energy flow, trophic levels and ecological pyramids.
 * Every key re-derived 2026-12-16: all 13 agree. 2f21cbcc (2024 Q27) carries NTA's key with a
 * notice and grace: its statement (C) prints "organic" where NCERT has "inorganic".
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Ecosystem",
  order: ["Productivity and Decomposition", "Energy Flow, Trophic Levels and Pyramids"],
  bySubtopic: {
    "Productivity and Decomposition": ["Productivity", "Decomposition"],
    "Energy Flow, Trophic Levels and Pyramids": ["Energy Flow", "Ecological Pyramids"],
  },
  expected: {
    "Productivity and Decomposition": 8,
    "Energy Flow, Trophic Levels and Pyramids": 5,
  },
  total: 13,
};
export default plan;
