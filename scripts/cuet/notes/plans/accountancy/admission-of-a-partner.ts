import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Admission of a Partner (21 q, 2023-2026), re-cut for /notes into two pages:
 * admission and the new and sacrificing ratios; and goodwill, revaluation, reserves and capital
 * on admission. Every key re-derived 2026-12-15: all agree; 2023 Q49 was dropped by NTA.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Admission of a Partner",
  order: ["Admission and the New Ratio", "Goodwill, Revaluation and Reserves on Admission"],
  bySubtopic: {
    "Admission and the New Ratio": ["New Ratio and Sacrificing Ratio"],
    "Goodwill, Revaluation and Reserves on Admission": [
      "Treatment of Goodwill",
      "Revaluation and Capital Adjustment",
      "Treatment of Reserves and Accumulated Profits",
    ],
  },
  expected: {
    "Admission and the New Ratio": 7,
    "Goodwill, Revaluation and Reserves on Admission": 14,
  },
  total: 21,
};
export default plan;
