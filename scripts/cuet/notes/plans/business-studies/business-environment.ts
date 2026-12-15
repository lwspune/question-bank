import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Business Environment (11 q, 2023-2026), one /notes page: meaning
 * and features, then the dimensions. Every key re-derived 2026-12-15: all agree; 2024 Q5
 * (online booking of air tickets) was dropped by NTA and is grace.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Business Environment",
  order: ["Business Environment and Its Dimensions"],
  bySubtopic: {
    "Business Environment and Its Dimensions": [
      "Features and Importance",
      "Dimensions of Business Environment",
    ],
  },
  expected: {
    "Business Environment and Its Dimensions": 11,
  },
  total: 11,
};
export default plan;
