/**
 * Reshape plan: MPSC Group B & C Prelims "Centre-State Relations" (17 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gcs.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Legislative and Administrative Relations",
  t1: "Finance and the Reform Commissions",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Polity",
  chapter: "Centre-State Relations",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["d744005b", "e39c32c5", "a2d7be43", "50794f2e", "46b6cc69", "0e8ae0e8", "02b7eaf8"],
    [T.t1]: ["ee5be935", "a01c4aea", "0711655e", "58da76cb", "35fa8da1", "066ca2c0", "05cea825", "0b413ba0", "cf411b47", "627abe3e"],
  },
  expected: { [T.t0]: 7, [T.t1]: 10 },
  total: 17,
};

export default plan;
