import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Issue and Redemption of Debentures (15 q, 2023-2026), re-cut for /notes into
 * two pages: what debentures are, their kinds, collateral and redemption; and issuing them for
 * cash, to vendors, and the loss on issue. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Issue and Redemption of Debentures",
  order: ["Debentures and Their Kinds", "Issuing Debentures"],
  bySubtopic: {
    "Debentures and Their Kinds": [
      "Nature and Types of Debentures",
      "Debentures as Collateral Security",
      "Interest and Redemption",
    ],
    "Issuing Debentures": ["Issue of Debentures"],
  },
  expected: {
    "Debentures and Their Kinds": 5,
    "Issuing Debentures": 10,
  },
  total: 15,
};
export default plan;
