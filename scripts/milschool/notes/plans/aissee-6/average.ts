/**
 * Reshape plan: AISSEE Class 6 "Average" (10 q, 2020 and 2023-2026). Every key re-solved and agreed;
 * one page (a plain average, two groups or a change to every number, and working back from the average).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { total: "Average and Total" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Average",
  order: [T.total],
  byPrefix: {
    [T.total]: ["4d39309e", "d6797b4d", "833f6e4c", "47a47598", "d636afae", "3e4daa01", "9a7cbfe1", "285454ea", "43821234", "64c2aad2"],
  },
  expected: { [T.total]: 10 },
  total: 10,
};

export default plan;
