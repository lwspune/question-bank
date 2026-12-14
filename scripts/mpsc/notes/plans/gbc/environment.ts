/**
 * Reshape plan: MPSC Group B & C Prelims "Environment" (7 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gen.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Environment",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "General Science",
  chapter: "Environment",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["452e9df9", "86361184", "24ebf574", "977f5beb", "e3b134e1", "298eb28b", "d6e03beb"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
