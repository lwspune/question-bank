/**
 * Reshape plan: MPSC Group B & C Prelims "Human Geography" (16 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/ghg.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Population of India and the World",
  t1: "Settlements and Economic Activities",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Geography",
  chapter: "Human Geography",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["14e0f311", "19239eb5", "217fc60c", "3d7e003f", "96e3d7a1", "116401fa", "501445b1", "aaba0293", "caff8a8d", "3ab63486", "70afec7d"],
    [T.t1]: ["67721ffc", "d85484d5", "ac667c20", "c2cb176f", "db74d505"],
  },
  expected: { [T.t0]: 11, [T.t1]: 5 },
  total: 16,
};

export default plan;
