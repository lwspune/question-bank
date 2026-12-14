/**
 * Reshape plan: MPSC State Services Prelims "Judiciary" (16 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sju.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Courts, Writs and Lok Adalats",
  t1: "Judicial Review and Landmark Cases",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Polity",
  chapter: "Judiciary",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["82a56e1d", "b1a7950c", "862e6aee", "22126c14", "466a40f3", "dbc61d64", "1aaafeeb", "9c89e558"],
    [T.t1]: ["17a76ad7", "14513fad", "8a71f803", "124e2fd4", "ff6476f4", "1cbc8589", "0f1d2dd4", "7711e12a"],
  },
  expected: { [T.t0]: 8, [T.t1]: 8 },
  total: 16,
};

export default plan;
