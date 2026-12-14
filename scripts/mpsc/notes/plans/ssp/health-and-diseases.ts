/**
 * Reshape plan: MPSC State Services Prelims "Health and Diseases" (17 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/shd.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Diseases, Medicines and Public Health",
  t1: "Nutrition and the Body",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "General Science",
  chapter: "Health and Diseases",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["90016c59", "312ccd46", "bb7181b8", "e09c9a0a", "886c3fb2", "443d6b40", "a96e2aff", "d7dd00db", "7a0cb500", "4a5e0c28", "a71ab9c6"],
    [T.t1]: ["e3776d16", "822e978e", "f626dd61", "d03b30a6", "7d8033d1", "25110564"],
  },
  expected: { [T.t0]: 11, [T.t1]: 6 },
  total: 17,
};

export default plan;
