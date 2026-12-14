/**
 * Reshape plan: MPSC State Services Prelims "Art and Culture" (8 q). Every key re-solved; none
 * cancelled, none in doubt.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Festivals, Shrines and Languages",
  t1: "Dance and Painting",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "History",
  chapter: "Art and Culture",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["524f24cb", "dfdc1df4", "d5d26d3e", "2c2b2079", "d429afca"],
    [T.t1]: ["320786a9", "af8a0148", "25f26940"],
  },
  expected: { [T.t0]: 5, [T.t1]: 3 },
  total: 8,
};

export default plan;
