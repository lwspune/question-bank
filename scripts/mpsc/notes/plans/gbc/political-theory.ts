/**
 * Reshape plan: MPSC Group B & C Prelims "Political Theory" (5 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gpt.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Democracy and Political Thinkers",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Polity",
  chapter: "Political Theory",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["3b10f87c", "e71f244c", "85cc2af3", "80300c92", "ce0cddf1"],
  },
  expected: { [T.t0]: 5 },
  total: 5,
};

export default plan;
