/**
 * Reshape plan: RMS CET Class 9 "Modern India: Colonial Rule" (11 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Company Rule and 1857",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Social Science",
  chapter: "Modern India: Colonial Rule",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["830376b8", "4b3ec86e", "3fa4b319", "17d324a7", "70bfa129", "ca471981", "d395ef15", "5b7d1dfd", "de408983", "9b2f80a1", "63fd4e38"],
  },
  expected: { [T.t0]: 11 },
  total: 11,
};

export default plan;
