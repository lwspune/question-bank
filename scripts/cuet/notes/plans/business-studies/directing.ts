import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Directing (17 q, 2023-2026), re-cut for /notes into two pages: the
 * meaning and elements of directing with leadership and communication; and motivation, with
 * Maslow's hierarchy and incentives. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Directing",
  order: ["Directing, Leadership and Communication", "Motivation and Incentives"],
  bySubtopic: {
    "Directing, Leadership and Communication": [
      "Importance and Principles of Directing",
      "Leadership",
      "Communication",
    ],
    "Motivation and Incentives": ["Motivation"],
  },
  expected: {
    "Directing, Leadership and Communication": 6,
    "Motivation and Incentives": 11,
  },
  total: 17,
};
export default plan;
