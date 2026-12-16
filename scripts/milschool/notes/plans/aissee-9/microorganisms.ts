/**
 * Reshape plan: AISSEE Class 9 "Microorganisms" (10 q, 2020, 2021, 2022, 2024, 2025, 2026). Every key re-solved and agreed.
 * One page: the four groups of microbes, useful microbes, and microbes that cause disease.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { microbes: "Microbes: Friend and Foe" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Microorganisms",
  order: [T.microbes],
  byPrefix: {
    [T.microbes]: ["c1867de4", "55a00986", "f540009e", "7dcca236", "d1eeb532", "a1f5c1b4", "e102b7f7", "ffaa4457", "a8f47a85", "ba83f7dc"],
  },
  expected: { [T.microbes]: 10 },
  total: 10,
};

export default plan;
