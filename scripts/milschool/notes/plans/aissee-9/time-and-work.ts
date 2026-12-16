/**
 * Reshape plan: AISSEE Class 9 "Time and Work" (13 q, 2020-2022 and 2024-2026). Every key re-solved and agreed.
 * Three pages: men and days (man-days), working together (one day's work, someone leaving, sharing the
 * wages), then pipes and cisterns.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  mandays: "Men, Days and Work",
  together: "Working Together",
  pipes: "Pipes and Cisterns",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Time and Work",
  order: [T.mandays, T.together, T.pipes],
  byPrefix: {
    [T.mandays]: ["ebf22837", "cf957592", "b19c88bc", "60107272", "49840354"],
    [T.together]: ["9793f945", "e384cb00", "adf238c5", "f6bcbcf2"],
    [T.pipes]: ["a0c4586f", "4151bdaf", "4349d782", "b858fc7b"],
  },
  expected: { [T.mandays]: 5, [T.together]: 4, [T.pipes]: 4 },
  total: 13,
};

export default plan;
