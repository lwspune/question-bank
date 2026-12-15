import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Tools of Financial Analysis (7 q, 2023-2026), one /notes page: what
 * financial statement analysis is, its limits, and comparative, common size and trend
 * analysis. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Tools of Financial Analysis",
  order: ["Analysing Financial Statements"],
  bySubtopic: {
    "Analysing Financial Statements": ["Objectives and Limitations", "Comparative and Common Size Statements"],
  },
  expected: {
    "Analysing Financial Statements": 7,
  },
  total: 7,
};
export default plan;
