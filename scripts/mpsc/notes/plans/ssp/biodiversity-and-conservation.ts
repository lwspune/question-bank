/**
 * Reshape plan: MPSC State Services Prelims "Biodiversity and Conservation" (24 q). Keys are MPSC final keys, read against each stored solution; rows with no solution solved by hand where a page features them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sbc.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Biodiversity and Its Threats",
  t1: "Species and Their Status",
  t2: "Protected Areas",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Environment",
  chapter: "Biodiversity and Conservation",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["998036e3", "6be1e426", "8b35d9cb", "b73e1099", "600f75c8", "f2ca02e2", "0252baf6", "0006a5ae", "59c9454b"],
    [T.t1]: ["893ecbcd", "9cabb381", "bbbb2ff8", "ee442433", "39cf8f8f", "2fe46e0f", "fc44f37f", "c771f3ea"],
    [T.t2]: ["6ef40e07", "3017cf94", "1a365d82", "2f0c7882", "e32319e3", "6a6502fb", "a5da819b"],
  },
  expected: { [T.t0]: 9, [T.t1]: 8, [T.t2]: 7 },
  total: 24,
};

export default plan;
