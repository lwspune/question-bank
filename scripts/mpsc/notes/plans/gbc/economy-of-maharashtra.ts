/**
 * Reshape plan: MPSC Group B & C Prelims "Economy of Maharashtra" (19 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gem.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Maharashtra Agriculture and Cooperation",
  t1: "Maharashtra Industry, Finances and Development",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Economics",
  chapter: "Economy of Maharashtra",
  absorb: ["Maharashtra Economy"],
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["fc68742b", "0a6bce34", "4fa68b2f", "a3eb3a44", "998b2f53", "40ba98ff", "f09134a8", "c2afd8e3"],
    [T.t1]: ["83e8069d", "5a065c47", "dee9b420", "66cca364", "45fc8f58", "ab3ad1da", "edc55df2", "0cd6fb88", "076b041e", "49a0f8b3", "cf1221fd"],
  },
  expected: { [T.t0]: 8, [T.t1]: 11 },
  total: 19,
};

export default plan;
