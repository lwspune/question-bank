import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Nature and Significance of Management (15 q, 2023-2026), re-cut for
 * /notes into two pages: what management is, its objectives and nature; and its levels,
 * functions and coordination. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Nature and Significance of Management",
  order: ["What Management Is", "Levels, Functions and Coordination"],
  bySubtopic: {
    "What Management Is": ["Concept and Objectives", "Management as Science, Art and Profession"],
    "Levels, Functions and Coordination": ["Levels and Functions of Management", "Coordination"],
  },
  expected: {
    "What Management Is": 8,
    "Levels, Functions and Coordination": 7,
  },
  total: 15,
};
export default plan;
