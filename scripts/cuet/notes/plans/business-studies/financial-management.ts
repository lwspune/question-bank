import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Financial Management (18 q, 2023-2026), re-cut for /notes into two
 * pages: the aim and decisions of financial management, financial planning and fixed and
 * working capital; and capital structure and its factors. Every key re-derived 2026-12-15:
 * all agree.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Financial Management",
  order: ["Financial Decisions, Planning and Capital Needs", "Capital Structure and Its Factors"],
  bySubtopic: {
    "Financial Decisions, Planning and Capital Needs": [
      "Financial Decisions",
      "Financial Planning",
      "Fixed and Working Capital",
    ],
    "Capital Structure and Its Factors": ["Capital Structure"],
  },
  expected: {
    "Financial Decisions, Planning and Capital Needs": 11,
    "Capital Structure and Its Factors": 7,
  },
  total: 18,
};
export default plan;
