/**
 * Reshape plan: MPSC Group B & C Prelims "Verbal Reasoning" (23 q). Keys are MPSC's final keys, read against each stored solution; rows with no solution checked where a page features or teaches them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gvr.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Codes, Relations and Statements",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Reasoning and Aptitude",
  chapter: "Verbal Reasoning",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["121f72b7", "1350aba3", "43aa1b20", "7287cbd0", "c39feef0", "d46df302", "ee528c3a", "07496102", "1b775616", "20a6156b", "4d3127aa", "58fd4a8f", "8ccd27eb", "8d6d369b", "92c4a9f3", "baa54da1", "e1884b2d", "e485701e", "e4da89bd", "0e033c28", "3efdf3d8", "9ce3a472", "c2051dd9"],
  },
  expected: { [T.t0]: 23 },
  total: 23,
};

export default plan;
