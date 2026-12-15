import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Cash Flow Statement (13 q, 2023-2026), re-cut for /notes into two pages:
 * the statement and classifying cash flows; and preparing it, operating cash flow and
 * non-cash transactions. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Cash Flow Statement",
  order: ["Operating, Investing and Financing Activities", "Preparing the Cash Flow Statement"],
  bySubtopic: {
    "Operating, Investing and Financing Activities": [
      "Classification of Activities",
      "Investing and Financing Activities",
    ],
    "Preparing the Cash Flow Statement": ["Cash from Operating Activities"],
  },
  byPrefix: {
    "Preparing the Cash Flow Statement": ["7ca46998", "3e2e1bac"],
  },
  expected: {
    "Operating, Investing and Financing Activities": 8,
    "Preparing the Cash Flow Statement": 5,
  },
  total: 13,
};
export default plan;
