/**
 * Reshape plan: AISSEE Class 9 "Coding-Decoding" (10 q, 2020, 2021, 2022, 2024, 2025, 2026). Every
 * key re-solved and agreed. One page: letters moved by one step, by changing steps or in reversed
 * halves, and letters or words matched to codes.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { codes: "Letter and Number Codes" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Coding-Decoding",
  order: [T.codes],
  byPrefix: {
    [T.codes]: ["ac1387ea", "f73fb625", "f67c8a56", "99a024c6", "8fd39840", "65e153bd", "051b8a40", "c39e0def", "8c0a5cf0", "aea1f2bf"],
  },
  expected: { [T.codes]: 10 },
  total: 10,
};

export default plan;
