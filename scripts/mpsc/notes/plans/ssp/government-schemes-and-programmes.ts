/**
 * Reshape plan: MPSC State Services Prelims "Government Schemes and Programmes" (30 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sgs.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Financial Inclusion, Social Security and Food Schemes",
  t1: "Women, Child, Rural and Urban Schemes",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Economics",
  chapter: "Government Schemes and Programmes",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["6b42b860", "a470798a", "8a343c86", "5b27771d", "885f674f", "6b8a6abb", "8e4c3999", "72c3f4d0", "c6b06946", "28e5272d", "2de7f01c"],
    [T.t1]: ["a3610cd8", "b9acef66", "35a9650b", "4620b8a7", "fcc32d05", "4e774c43", "c3413188", "710e69c5", "01ad515b", "81b04be7", "db3ed645", "f5756266", "c638cf8a", "2da867a5", "ecc359ee", "27efd627", "b90843aa", "e13e466a", "84a29fed"],
  },
  expected: { [T.t0]: 11, [T.t1]: 19 },
  total: 30,
};

export default plan;
