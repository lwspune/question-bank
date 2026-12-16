/**
 * Reshape plan: AISSEE Class 6 "Environment" (5 q, 2022, 2024, 2026). Every key re-solved.
 * One page: saving resources, and pollution and the biosphere.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { resources: "Resources and Pollution" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "General Knowledge",
  chapter: "Environment",
  order: [T.resources],
  byPrefix: {
    [T.resources]: ["6e2a5716", "3fc2ba2d", "81ecec41", "5dd0a2db", "5330f4f1"],
  },
  expected: { [T.resources]: 5 },
  total: 5,
};

export default plan;
