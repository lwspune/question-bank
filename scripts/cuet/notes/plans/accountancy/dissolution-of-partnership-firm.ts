import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Dissolution of Partnership Firm (21 q, 2023-2026), re-cut for /notes into two
 * pages: the ways a firm is dissolved; and the realisation account with the settlement of
 * accounts. Every key re-derived 2026-12-15: all 21 agree (2024 Q36, bank overdraft, is a
 * two-answer key).
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Dissolution of Partnership Firm",
  order: ["How a Firm Is Dissolved", "Realisation and Settling the Accounts"],
  bySubtopic: {
    "How a Firm Is Dissolved": ["Modes of Dissolution"],
    "Realisation and Settling the Accounts": ["Realisation Account", "Settlement of Accounts"],
  },
  expected: {
    "How a Firm Is Dissolved": 5,
    "Realisation and Settling the Accounts": 16,
  },
  total: 21,
};
export default plan;
