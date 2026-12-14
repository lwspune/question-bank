/**
 * Reshape plan: MPSC State Services Prelims "Data Interpretation" (5 q). Keys are MPSC's final keys; the two rows the page features were checked by hand.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sdi.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Tables, Graphs and Charts",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Reasoning and Aptitude",
  chapter: "Data Interpretation",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["22a4a0be", "6e92e627", "02a60b4e", "1ee2b64f", "5b86179c"],
  },
  expected: { [T.t0]: 5 },
  total: 5,
};

export default plan;
