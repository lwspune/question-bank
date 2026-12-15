import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Financial Markets (14 q, 2023-2026), re-cut for /notes into two
 * pages: the money and capital markets; and the stock exchange, trading and SEBI. The chapter
 * is no longer in the NCERT book but CUET 2026 asked 5 questions on it. Every key re-derived
 * 2026-12-15: all agree; 2024 Q31 (SEBI functions) has two answers in NTA's key and is grace.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Financial Markets",
  order: ["Money Market and Capital Market", "Stock Exchange, Trading and SEBI"],
  bySubtopic: {
    "Money Market and Capital Market": ["Money Market", "Capital Market"],
    "Stock Exchange, Trading and SEBI": ["Stock Exchange", "SEBI"],
  },
  expected: {
    "Money Market and Capital Market": 7,
    "Stock Exchange, Trading and SEBI": 7,
  },
  total: 14,
};
export default plan;
