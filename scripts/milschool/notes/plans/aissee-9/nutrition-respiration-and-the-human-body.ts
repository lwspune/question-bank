/**
 * Reshape plan: AISSEE Class 9 "Nutrition, Respiration and the Human Body" (6 q, 2020, 2026). Every key re-solved and agreed.
 * Not featured: 90454de2 (ORS full form, key "Oral Rehydration Solution"; "Oral Rehydration Salt", option D, is also a used expansion).
 * One page: food, chlorophyll and digestion, and breathing and excretion.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { body: "Food, Breathing and Excretion" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Nutrition, Respiration and the Human Body",
  order: [T.body],
  byPrefix: {
    [T.body]: ["51c1b372", "9d094f9a", "c9c90f2f", "3e798c49", "90454de2", "aa3f5cfb"],
  },
  expected: { [T.body]: 6 },
  total: 6,
};

export default plan;
