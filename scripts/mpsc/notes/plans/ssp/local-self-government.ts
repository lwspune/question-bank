/**
 * Reshape plan: MPSC State Services Prelims "Local Self-Government" (11 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sls.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Panchayati Raj, Municipalities and Zilla Parishads",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Polity",
  chapter: "Local Self-Government",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["59500a15", "94401dc0", "f60e5993", "592d01dc", "cb0d1253", "ca402306", "5eba38d5", "1afbb4ac", "d73bcd35", "c50d11d3", "65e4f714"],
  },
  expected: { [T.t0]: 11 },
  total: 11,
};

export default plan;
