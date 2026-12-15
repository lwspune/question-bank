import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Retirement and Death of a Partner (17 q, 2023-2026), re-cut for /notes into
 * two pages: retirement (gaining ratio, revaluation, reserves and the amount due); and death of a
 * partner (executors and profit to the date of death). Every key re-derived 2026-12-15: all 17
 * agree.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Retirement and Death of a Partner",
  order: ["Retirement and the Gaining Ratio", "When a Partner Dies"],
  bySubtopic: {
    "Retirement and the Gaining Ratio": [
      "Gaining Ratio",
      "Treatment of Reserves and Revaluation",
      "Settlement of Accounts",
    ],
    "When a Partner Dies": ["Death of a Partner"],
  },
  expected: {
    "Retirement and the Gaining Ratio": 10,
    "When a Partner Dies": 7,
  },
  total: 17,
};
export default plan;
