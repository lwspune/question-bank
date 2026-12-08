/**
 * Reshape plan: RMS CET Class 9 "Algebraic Expressions and Identities" (8 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Expressions and Identities",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Algebraic Expressions and Identities",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["6a21364f", "90ff1bfa", "e3b33914", "844d70d5", "bfaef71a", "d9ec4db1", "df817c75", "5a84b816"],
  },
  expected: { [T.t0]: 8 },
  total: 8,
};

export default plan;
