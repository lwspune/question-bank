import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Principles of Management (15 q, 2023-2026), re-cut for /notes into
 * two pages: the nature of principles and Fayol's fourteen; and Taylor's scientific
 * management. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Principles of Management",
  order: ["Principles and Fayol's Fourteen", "Taylor's Principles and Techniques"],
  bySubtopic: {
    "Principles and Fayol's Fourteen": ["Nature and Significance of Principles", "Fayol's Principles"],
    "Taylor's Principles and Techniques": ["Taylor's Scientific Management"],
  },
  expected: {
    "Principles and Fayol's Fourteen": 8,
    "Taylor's Principles and Techniques": 7,
  },
  total: 15,
};
export default plan;
