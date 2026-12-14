/**
 * Reshape plan: MPSC Group B & C Prelims "Maharashtra Administration" (10 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gma.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Maharashtra Government and Legislature",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Polity",
  chapter: "Maharashtra Administration",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["587f225d", "800be72a", "364a200b", "ada139cd", "fbdefbe4", "86018f57", "8e086d76", "06f93402", "3bd8a006", "e3bc947a"],
  },
  expected: { [T.t0]: 10 },
  total: 10,
};

export default plan;
