/**
 * Reshape plan: AISSEE Class 9 "Simple and Compound Interest" (11 q, 2020-2022 and 2024-2026). Every key
 * re-solved and agreed. Two pages: simple interest (the formula, working back to the principal), then
 * compound interest (amount and interest, finding the rate or time, growth and depreciation).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  simple: "Simple Interest",
  compound: "Compound Interest",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Simple and Compound Interest",
  order: [T.simple, T.compound],
  byPrefix: {
    [T.simple]: ["385fa269", "96d1dc0b", "b163b03f"],
    [T.compound]: ["8d9d78e2", "4dae4c05", "c839dabc", "ec4e321e", "f99fd65a", "923673eb", "82f903e0", "6b7d9c02"],
  },
  expected: { [T.simple]: 3, [T.compound]: 8 },
  total: 11,
};

export default plan;
