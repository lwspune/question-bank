/**
 * Reshape plan: MPSC State Services Prelims "Interpersonal and Communication Skills" (15 q). Keys are MPSC's final keys, which give every option its own marks (no option loses marks); the marks are read from each stored solution. Keys that cut against the pattern of the rest are kept as MPSC printed them, tagged and never featured.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sip.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Colleagues and Subordinates",
  t1: "Honesty and Self-respect",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Decision Making",
  chapter: "Interpersonal and Communication Skills",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["c315a633", "27505cfa", "c30cb29a", "8a9574c7", "28435b51", "5ce8ab1e", "5339f313", "8e022083"],
    [T.t1]: ["8ac4c536", "d0f6c688", "0cc96532", "7253aaea", "eb924a55", "d46fba78", "83261d9a"],
  },
  expected: { [T.t0]: 8, [T.t1]: 7 },
  total: 15,
};

export default plan;
