/**
 * Reshape plan: AISSEE Class 9 "Non-Verbal Reasoning" (15 q, 2020, 2022, 2024, 2025, 2026). Every key
 * re-solved; the figure rows checked on their figures where the working needed it. bcd14959 (water
 * image, 2024) carries a notice (two options drawn almost alike) and is never featured. Mirror images,
 * hidden figures and placing dots first, then painted cubes, dice and counting.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  mirror: "Mirror Images and Hidden Figures",
  cubes: "Cubes, Dice and Counting",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Non-Verbal Reasoning",
  order: [T.mirror, T.cubes],
  byPrefix: {
    [T.mirror]: ["ce2863e0", "bcd14959", "b706a633", "987684c1", "ffb81dc1", "2fe4627b", "6a591c5c"],
    [T.cubes]: ["7e4cbac6", "9b459827", "f29fd4f0", "b6b93b53", "dceb7321", "e2148937", "4d9b3223", "064c8779"],
  },
  expected: { [T.mirror]: 7, [T.cubes]: 8 },
  total: 15,
};

export default plan;
