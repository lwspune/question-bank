import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Consumer Protection (14 q, 2023-2026), re-cut for /notes into two
 * pages: the importance of consumer protection with consumer rights and responsibilities;
 * and the Consumer Protection Act 2019 and its redressal machinery. Every key re-derived
 * 2026-12-15: all agree; 2026 Q21 has two answers in NTA's key and is grace. The 2023
 * jurisdiction questions use the Act's original money limits, revised in December 2021.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Consumer Protection",
  order: ["Consumer Rights and Responsibilities", "The Consumer Protection Act and Redressal"],
  bySubtopic: {
    "Consumer Rights and Responsibilities": ["Consumer Rights and Responsibilities"],
    "The Consumer Protection Act and Redressal": ["Consumer Protection Act and Redressal"],
  },
  expected: {
    "Consumer Rights and Responsibilities": 7,
    "The Consumer Protection Act and Redressal": 7,
  },
  total: 14,
};
export default plan;
