/**
 * Reshape plan: MPSC Group B & C Prelims "Data Interpretation" (9 q). Keys are MPSC's final keys, read against each stored solution; rows with no solution checked where a page features or teaches them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gdi.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Charts and Tables",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Reasoning and Aptitude",
  chapter: "Data Interpretation",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["fb0e6db8", "2c3d7f72", "1257ff3b", "6f780fb4", "5e60e4ab", "aac3306e", "34896219", "50cb5e8b", "94f21094"],
  },
  expected: { [T.t0]: 9 },
  total: 9,
};

export default plan;
