/**
 * Reshape plan: MPSC State Services Prelims "Rights, Laws and Policy" (22 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/srl.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Citizens, Minorities and Other Provisions",
  t1: "Welfare Acts and National Policies",
  t2: "Maharashtra Laws, Corruption and Real Estate",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Polity",
  chapter: "Rights, Laws and Policy",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["ecc22cdc", "12a6e786", "774674a6", "c8c2c10b", "2d37b196", "1758fc4b", "5728006a", "67c43963"],
    [T.t1]: ["cd082b85", "a97188ce", "a0aa8093", "7a4731fc", "ab6ab0b2", "e01c6e55", "e6b5bb4e", "77280201"],
    [T.t2]: ["8c385238", "02f28341", "f4e49f65", "239e7839", "faac8d58", "eb4e8195"],
  },
  expected: { [T.t0]: 8, [T.t1]: 8, [T.t2]: 6 },
  total: 22,
};

export default plan;
