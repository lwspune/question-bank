/**
 * Reshape plan: AISSEE Class 9 "Exponents and Powers" (12 q, 2020-2022, 2025 and 2026). Every key re-solved
 * and agreed. Two pages: the laws of exponents (laws, negative powers, standard form), then fractional powers
 * and equations in powers (roots as powers, making the bases equal, the two harder identities).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  laws: "Laws of Exponents",
  equations: "Fractional Powers and Equations",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Exponents and Powers",
  order: [T.laws, T.equations],
  byPrefix: {
    [T.laws]: ["9c6d8ae3", "f7a58dd5", "5153c0cf", "90bd4a09"],
    [T.equations]: ["737e40a6", "a0e61909", "4d6d6157", "893872a3", "29878401", "79feafd0", "12fbd135", "7a9a6166"],
  },
  expected: { [T.laws]: 4, [T.equations]: 8 },
  total: 12,
};

export default plan;
