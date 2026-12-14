/**
 * Reshape plan: MPSC State Services Prelims "Constitutional and Statutory Bodies" (30 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/scb.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Election, Audit and Public Service Commissions",
  t1: "Human Rights and Welfare Commissions",
  t2: "Information Commission, Lokpal and Other Bodies",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Polity",
  chapter: "Constitutional and Statutory Bodies",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["ecd57d38", "e532b1d7", "0924d249", "aa55a0f1", "2a32a128", "7ed9ca9b", "7c831d48", "0f1812ea", "afcd5ec2", "9b88c579", "0e54ce09"],
    [T.t1]: ["7f1a0fae", "c67119f1", "789a7463", "581da817", "f823bd9f", "702a4543", "ba594b7b", "978b89b4", "2aa10b6b", "bac6b129"],
    [T.t2]: ["db316b82", "29ac62ab", "52494b3b", "11e6cf2e", "141588d0", "ef826671", "7dc2730b", "e839aed9", "d0d1f2cf"],
  },
  expected: { [T.t0]: 11, [T.t1]: 10, [T.t2]: 9 },
  total: 30,
};

export default plan;
