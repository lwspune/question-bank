/**
 * Reshape plan: MPSC State Services Prelims "Money, Banking and Finance" (7 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/smb.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Banks, Note Issue, Taxes and the Budget",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Economics",
  chapter: "Money, Banking and Finance",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["8a7749f1", "6bef121f", "8d257fd2", "bbac0a5b", "bac61163", "75c3a39e", "f30fc8df"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
