/**
 * Reshape plan: MPSC Group B & C Prelims "Physical Geography" (15 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gpg.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "The Earth, its Interior and Rocks",
  t1: "Atmosphere, Winds and Climate",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Geography",
  chapter: "Physical Geography",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["64915b22", "59e24e1e", "a2fa2515", "2524152d", "6e1e8b53", "05019d63", "3d7c0198"],
    [T.t1]: ["0fd6116b", "b267ee84", "4386e274", "69618e82", "ecbab0ac", "cca3655f", "f118bcc9", "d7a32c33"],
  },
  expected: { [T.t0]: 7, [T.t1]: 8 },
  total: 15,
};

export default plan;
