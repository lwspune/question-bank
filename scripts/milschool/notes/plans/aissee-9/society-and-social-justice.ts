/**
 * Reshape plan: AISSEE Class 9 "Society and Social Justice" (8 q, 2020-2025). Every key re-solved and agreed.
 * One page: diversity and secularism, marginalised groups and the law, public facilities and markets.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { justice: "Diversity, Justice and Public Life" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Social Science",
  chapter: "Society and Social Justice",
  order: [T.justice],
  byPrefix: {
    [T.justice]: ["c58a13c2", "596eb568", "7f249fd3", "8c58a48d", "73a7d421", "8aa5dc95", "b4b305c9", "b97ff1ec"],
  },
  expected: { [T.justice]: 8 },
  total: 8,
};

export default plan;
