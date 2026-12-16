/**
 * Reshape plan: AISSEE Class 9 "Factorisation" (6 q, 2020-2022, 2024 and 2026). Every key re-solved and
 * agreed. One page: factorising with identities (difference of squares, difference of cubes, a perfect
 * square), and dividing one polynomial by another (cancelling factors, long division, the remainder).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { factors: "Factors and Division" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Factorisation",
  order: [T.factors],
  byPrefix: {
    [T.factors]: ["d31d2f01", "7f5ae4da", "99de768d", "65ddddb6", "60bffd78", "ba19a8cf"],
  },
  expected: { [T.factors]: 6 },
  total: 6,
};

export default plan;
