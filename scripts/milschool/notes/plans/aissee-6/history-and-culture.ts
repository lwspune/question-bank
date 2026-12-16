/**
 * Reshape plan: AISSEE Class 6 "History and Culture" (26 q, 2020, 2022-2026). Every key re-solved.
 * Three pages: ancient India and the freedom struggle, monuments, and dances, arts and ways of life.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  history: "Ancient India and the Freedom Struggle",
  monuments: "Monuments and Heritage",
  culture: "Dances, Arts and Ways of Life",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "General Knowledge",
  chapter: "History and Culture",
  order: [T.history, T.monuments, T.culture],
  byPrefix: {
    [T.history]: ["e39675c0", "5e65f292", "ff689193", "b55598cb", "ecfeaa2f", "3abc4f64", "8813d59a", "f7ced308"],
    [T.monuments]: ["3da4f218", "3d946212", "f8541989", "bc606140", "4f9f8b81", "ddfd05b5", "6b4a37c8"],
    [T.culture]: ["96cac15d", "e5f95c5a", "b39d4426", "88b61d6b", "cf1dd0d7", "ac044000", "b6291d7c", "a396c41d", "f752e17c", "043e9538", "d625478b"],
  },
  expected: { [T.history]: 8, [T.monuments]: 7, [T.culture]: 11 },
  total: 26,
};

export default plan;
