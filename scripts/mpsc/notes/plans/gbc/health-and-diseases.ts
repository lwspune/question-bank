/**
 * Reshape plan: MPSC Group B & C Prelims "Health and Diseases" (40 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/ghd.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Infectious Diseases",
  t1: "Vaccines and Public Health",
  t2: "Nutrition, Vitamins and Disorders",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "General Science",
  chapter: "Health and Diseases",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["45de778d", "756079d8", "8c22b379", "b7b5935e", "c2132ac3", "deaa5142", "2947f465", "99946b3e", "f55d3020", "77a77c9d", "7ae6a6bc", "4560dce9", "dd509dcd", "3b568819", "d3a1c67a"],
    [T.t1]: ["304481c0", "4be2dc77", "94f2dccb", "1df975c4", "71228d03", "7fdc7600", "171af4df", "45e0fed7", "b2bc9b4d", "a89cea88", "08e35797", "6d10d0e2", "085c38a6"],
    [T.t2]: ["c957b8fa", "d0a3e7d3", "3fd7f05f", "95692393", "877f85c2", "ab595288", "c89be32a", "330e8320", "74538634", "586f18e8", "2307169e", "f34adec6"],
  },
  expected: { [T.t0]: 15, [T.t1]: 13, [T.t2]: 12 },
  total: 40,
};

export default plan;
