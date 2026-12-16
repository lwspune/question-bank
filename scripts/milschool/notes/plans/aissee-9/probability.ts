/**
 * Reshape plan: AISSEE Class 9 "Probability" (11 q, 2020-2022 and 2024-2026). Every key re-solved and agreed.
 * One page: experiments and events, probability by counting, and two coins or two dice.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { chance: "Probability of an Event" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Probability",
  order: [T.chance],
  byPrefix: {
    [T.chance]: ["64b11701", "8005ccfa", "eda6dfee", "6fae1226", "b4a1990b", "a7f55015", "aa576a43", "8dd382b6", "bbe76515", "c802e285", "c908ebc5"],
  },
  expected: { [T.chance]: 11 },
  total: 11,
};

export default plan;
