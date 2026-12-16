/**
 * Reshape plan: AISSEE Class 6 "Science" (50 q, 2020, 2022-2026). Every key re-solved.
 * Six pages: food, the body and health, plants, animals, water and salt, materials and instruments.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  food: "Food and Nutrition",
  body: "The Human Body and Health",
  plants: "Plants",
  animals: "Animals and Their Senses",
  water: "Water and Salt",
  materials: "Materials, Instruments and Forces",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "General Knowledge",
  chapter: "Science",
  order: [T.food, T.body, T.plants, T.animals, T.water, T.materials],
  byPrefix: {
    [T.food]: ["4cd32862", "09216100", "b70b4ef4", "8ec89e67", "5b86a354", "04eaab9e", "9fe279b8"],
    [T.body]: ["7605891f", "64b3f372", "7a5bf6a6", "e8c01690", "6decf4e2", "d30548f3", "df392792"],
    [T.plants]: ["dfe8917b", "8ef57919", "5b86743a", "d41371be", "fd100e3c", "36795a11", "c73db74d", "d9574c2a"],
    [T.animals]: ["8f1f79fa", "c4a3297d", "91011c41", "9ba72a34", "bba093a4", "bd2a58f0", "ebef070c", "b2d23476", "95f59cab", "f58da45c"],
    [T.water]: ["72c49947", "df00de1b", "ff0badd5", "828be08b", "6edb120c", "366ae7c8", "6e1d7e30", "d5c7712d", "fa0b5152"],
    [T.materials]: ["7ae5521e", "a1bfce5d", "a18e77c4", "47a78064", "a3cc06b1", "e9ee0692", "f9dd6dba", "3ac80570", "db73440a"],
  },
  expected: { [T.food]: 7, [T.body]: 7, [T.plants]: 8, [T.animals]: 10, [T.water]: 9, [T.materials]: 9 },
  total: 50,
};

export default plan;
