import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Accounting Ratios (13 q, 2023-2026), re-cut for /notes into two pages:
 * the kinds of ratios, liquidity and solvency; and activity and profitability ratios.
 * Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Accounting Ratios",
  order: ["Liquidity and Solvency Ratios", "Activity and Profitability Ratios"],
  bySubtopic: {
    "Liquidity and Solvency Ratios": ["Liquidity Ratios", "Solvency Ratios"],
    "Activity and Profitability Ratios": ["Activity Ratios", "Profitability Ratios"],
  },
  expected: {
    "Liquidity and Solvency Ratios": 5,
    "Activity and Profitability Ratios": 8,
  },
  total: 13,
};
export default plan;
