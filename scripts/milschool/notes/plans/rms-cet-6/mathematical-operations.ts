/**
 * Reshape plan: RMS CET Class 6 "Mathematical Operations" (15 q). Reshape plan: RMS CET Class 6 "Mathematical Operations" (15 q). Every key re-solved and agreed; no notices. Symbol substitution, missing numbers and number puzzles, then arithmetic reasoning.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Symbol Substitution",
  t1: "Missing Numbers and Number Puzzles",
  t2: "Arithmetic Reasoning",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Mathematical Operations",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["943a988b", "8781d6ff", "c9196162", "a3083cff", "b091a2ce"],
    [T.t1]: ["e834a97a", "a7577da1", "c1a52080", "7d4e4426", "81934980", "112981c3"],
    [T.t2]: ["a50965d8", "8ae00356", "c8b68d51", "dbafa488"],
  },
  expected: { [T.t0]: 5, [T.t1]: 6, [T.t2]: 4 },
  total: 15,
};

export default plan;
