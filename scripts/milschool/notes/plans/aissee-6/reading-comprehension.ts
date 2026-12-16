/**
 * Reshape plan: AISSEE Class 6 "Reading Comprehension" (18 q, four passages: 2020, 2022, 2024, 2026).
 * Every key re-solved and agreed with the stored key; 3ce4e995 carries a notice (NTA's key differs) and is not featured.
 * Two pages: facts and true-or-false statements, then word questions on a passage.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  facts: "Facts and Statements",
  words: "Words in a Passage",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "English",
  chapter: "Reading Comprehension",
  order: [T.facts, T.words],
  byPrefix: {
    [T.facts]: ["55c7b0da", "7c12b16a", "982c7109", "9be35fc7", "b5607112", "8930b95c", "39d4985d", "74caab62", "62217607", "eff57eed", "3e78ef3b", "74ac55d3", "659e44db"],
    [T.words]: ["3ce4e995", "07570521", "5f0a13a5", "60c22731", "2fdd7254"],
  },
  expected: { [T.facts]: 13, [T.words]: 5 },
  total: 18,
};

export default plan;
