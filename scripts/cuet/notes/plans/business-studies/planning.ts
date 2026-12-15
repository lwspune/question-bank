import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Planning (19 q, 2023-2026), re-cut for /notes into two pages: the
 * meaning, importance, limitations and process of planning; and the types of plans. Every
 * key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Planning",
  order: ["Planning: Meaning, Importance and Process", "Types of Plans and Standing Plans"],
  bySubtopic: {
    "Planning: Meaning, Importance and Process": ["Features, Importance and Limitations", "Planning Process"],
    "Types of Plans and Standing Plans": ["Types of Plans"],
  },
  expected: {
    "Planning: Meaning, Importance and Process": 11,
    "Types of Plans and Standing Plans": 8,
  },
  total: 19,
};
export default plan;
