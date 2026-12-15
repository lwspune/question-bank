import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Accounting for Partnership Firms: Fundamentals (21 q, 2023-2026), re-cut for
 * /notes into three pages: partnership and the deed; capital accounts and the appropriation of
 * profit; and guarantee of profit. Every key re-derived 2026-12-15: all 21 agree.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Accounting for Partnership Firms: Fundamentals",
  order: [
    "Partnership and the Partnership Deed",
    "Capital Accounts and Appropriation of Profit",
    "Guaranteeing a Partner's Profit",
  ],
  bySubtopic: {
    "Partnership and the Partnership Deed": ["Partnership Deed and Provisions in its Absence"],
    "Capital Accounts and Appropriation of Profit": [
      "Fixed and Fluctuating Capital",
      "Distribution of Profit and Past Adjustments",
      "Interest on Capital and Drawings",
    ],
    "Guaranteeing a Partner's Profit": ["Guarantee of Profit"],
  },
  expected: {
    "Partnership and the Partnership Deed": 6,
    "Capital Accounts and Appropriation of Profit": 8,
    "Guaranteeing a Partner's Profit": 7,
  },
  total: 21,
};
export default plan;
