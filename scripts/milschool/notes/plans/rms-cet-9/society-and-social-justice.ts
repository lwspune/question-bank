/**
 * Reshape plan: RMS CET Class 9 "Society and Social Justice" (5 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Society and Justice",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Social Science",
  chapter: "Society and Social Justice",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["63b4ee1e", "9172bb0b", "5647e875", "3cf861b1", "b8761134"],
  },
  expected: { [T.t0]: 5 },
  total: 5,
};

export default plan;
