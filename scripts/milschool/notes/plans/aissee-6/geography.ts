/**
 * Reshape plan: AISSEE Class 6 "Geography" (20 q, 2020, 2022-2026). Every key re-solved.
 * Two pages: India's rivers, mountains and soil, then places in India and the world.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  rivers: "Rivers, Mountains and Soil",
  places: "Places in India and the World",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "General Knowledge",
  chapter: "Geography",
  order: [T.rivers, T.places],
  byPrefix: {
    [T.rivers]: ["479e16c6", "5766f022", "7a984b4c", "d050bd9c", "858d31e0", "e5dca2fe", "f92c07e6", "8d503eec", "7e111cce"],
    [T.places]: ["ab90ac5c", "ef02924b", "7063c672", "772fe407", "64d4ea1a", "c6269874", "ec6d76fc", "fba5a009", "f5971c76", "19cb6eb9", "ba607f33"],
  },
  expected: { [T.rivers]: 9, [T.places]: 11 },
  total: 20,
};

export default plan;
