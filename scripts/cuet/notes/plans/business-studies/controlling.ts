import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Controlling (13 q, 2023-2026), re-cut for /notes into two pages:
 * the importance and limitations of controlling with its link to planning; and the
 * controlling process and techniques. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Controlling",
  order: ["Importance of Controlling and Planning", "Controlling Process and Techniques"],
  bySubtopic: {
    "Importance of Controlling and Planning": ["Importance and Limitations", "Relationship with Planning"],
    "Controlling Process and Techniques": ["Controlling Process"],
  },
  expected: {
    "Importance of Controlling and Planning": 7,
    "Controlling Process and Techniques": 6,
  },
  total: 13,
};
export default plan;
