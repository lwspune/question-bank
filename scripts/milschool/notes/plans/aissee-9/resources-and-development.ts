/**
 * Reshape plan: AISSEE Class 9 "Resources and Development" (41 q, 2020-2026). Every key re-solved; two rows
 * carry a notice (668f960f, d64d3131). Six pages in NCERT order: resources, land and water, forests and
 * wildlife, minerals and power, farming, industries.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  resources: "Resources and Sustainable Development",
  land: "Land, Soil and Water",
  forests: "Forests and Wildlife",
  minerals: "Minerals and Power",
  farming: "Agriculture",
  industry: "Industries",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Social Science",
  chapter: "Resources and Development",
  order: [T.resources, T.land, T.forests, T.minerals, T.farming, T.industry],
  byPrefix: {
    [T.resources]: ["49a0f414", "b7e0a756", "6ea200b5", "d7a414e6", "c2ff2efb", "8dc83da8", "dcfc253f"],
    [T.land]: ["5495c5c7", "668f960f", "d33eba75", "586eb426", "627b2a1a", "9c411144", "c270290a", "9603ff07"],
    [T.forests]: ["2fc5adaf", "3ce59912", "498f4d4c", "438b9476", "43d31f24"],
    [T.minerals]: ["e44b9135", "f0c75c03", "716292c4", "a028b053", "20374133", "73eeb104", "8a13512f", "d64d3131", "9a2e2a3d", "7989d980"],
    [T.farming]: ["2f6ff086", "5975e634", "3796274c", "8062496a", "bccd046b"],
    [T.industry]: ["c383244e", "e7b4515a", "40612a00", "4c290a7c", "88715eaf", "c94bff78"],
  },
  expected: { [T.resources]: 7, [T.land]: 8, [T.forests]: 5, [T.minerals]: 10, [T.farming]: 5, [T.industry]: 6 },
  total: 41,
};

export default plan;
