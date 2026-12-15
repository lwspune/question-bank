import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Computerised Accounting System (9 q, 2023-2026), one /notes page:
 * components and subsystems, security and advantages, codes, and databases. Every key
 * re-derived 2026-12-15; 2025 Q12 (need for codification) keys encryption, which
 * textbooks do not give, and is grace.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Computerised Accounting System",
  order: ["How a Computerised Accounting System Works"],
  bySubtopic: {
    "How a Computerised Accounting System Works": [
      "Features and Advantages",
      "Accounting Software and Database",
    ],
  },
  expected: {
    "How a Computerised Accounting System Works": 9,
  },
  total: 9,
};
export default plan;
