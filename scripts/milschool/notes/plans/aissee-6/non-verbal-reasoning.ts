/**
 * Reshape plan: AISSEE Class 6 "Non-Verbal Reasoning" (15 q, 2020 and 2022-2026). Every row has a
 * figure; every key re-solved on its figure and agreed. Mirror and water images with paper folding,
 * then embedded figures and counting, then grids, dice and fractions of a circle.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  mirror: "Mirror Images and Folding",
  embedded: "Embedded Figures and Counting",
  grids: "Grids, Dice and Fractions",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Intelligence",
  chapter: "Non-Verbal Reasoning",
  order: [T.mirror, T.embedded, T.grids],
  byPrefix: {
    [T.mirror]: ["e876db07", "90431a93", "bd341a3b", "69071278", "aa838e9b", "c62037df"],
    [T.embedded]: ["ed45e312", "e446702d", "60769217", "5b070fd6", "9d5581f6"],
    [T.grids]: ["d41d9527", "bb2a549b", "d66b5535", "7e97c496"],
  },
  expected: { [T.mirror]: 6, [T.embedded]: 5, [T.grids]: 4 },
  total: 15,
};

export default plan;
