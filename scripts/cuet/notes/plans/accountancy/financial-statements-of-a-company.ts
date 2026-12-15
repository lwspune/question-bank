import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Financial Statements of a Company (8 q, 2023-2026), one /notes page:
 * the Balance Sheet and Statement of Profit and Loss under Schedule III and where each item
 * is shown. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Financial Statements of a Company",
  order: ["The Company Balance Sheet and Profit and Loss"],
  bySubtopic: {
    "The Company Balance Sheet and Profit and Loss": ["Balance Sheet", "Statement of Profit and Loss"],
  },
  expected: {
    "The Company Balance Sheet and Profit and Loss": 8,
  },
  total: 8,
};
export default plan;
