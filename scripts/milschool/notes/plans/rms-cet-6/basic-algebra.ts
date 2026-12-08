/**
 * Reshape plan: RMS CET Class 6 "Basic Algebra" (9 q). Every key re-solved and agreed. Never featured: d22cf973 (misprinted equation, no option right as printed; notice + grace).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Algebraic Expressions",
  t1: "Simple Equations and Word Problems",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Basic Algebra",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["53f62baf", "a9bdb0bc", "ea5f1c0f", "f1dfbfc7"],
    [T.t1]: ["69bd077f", "d22cf973", "3b085af3", "fb74564b", "56f887a8"],
  },
  expected: { [T.t0]: 4, [T.t1]: 5 },
  total: 9,
};

export default plan;
