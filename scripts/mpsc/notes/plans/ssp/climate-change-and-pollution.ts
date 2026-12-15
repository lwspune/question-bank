/**
 * Reshape plan: MPSC State Services Prelims "Climate Change and Pollution" (35 q). Keys are MPSC final keys, read against each stored solution; rows with no solution solved by hand where a page features them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/scc.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Greenhouse Gases and Global Warming",
  t1: "Ozone Layer",
  t2: "Pollution and Waste",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Environment",
  chapter: "Climate Change and Pollution",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["89a6d407", "ef9e99bd", "4a7b2192", "6cac85cc", "5d8af978", "fc1c95ff", "5a8e1a05", "f2852a5d", "019a16f3", "08a029e6", "fb228950", "90d5c775", "ab470020", "ba8788c8", "19df1773", "1c3b960b", "7e743403", "ca244035"],
    [T.t1]: ["66ab4a52", "89139a44", "6c2c4c7d", "a9c1062c", "5d99b510"],
    [T.t2]: ["d6375f36", "dc41c8a2", "26e1abc0", "1cac1432", "53a88fff", "1287ec17", "81bb0bf1", "7040060d", "d923fc07", "7f36e193", "508b493c", "c2d2cd19"],
  },
  expected: { [T.t0]: 18, [T.t1]: 5, [T.t2]: 12 },
  total: 35,
};

export default plan;
