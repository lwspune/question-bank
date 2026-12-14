/**
 * Reshape plan: MPSC Group B & C Prelims "Local Self-Government" (47 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gls.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Panchayati Raj Origins and Committees",
  t1: "73rd Amendment and Part IX",
  t2: "Gram Sabha and Sarpanch",
  t3: "Gram Sevak, Zilla Parishad and Funds",
  t4: "Urban Bodies and State Election Commission",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Polity",
  chapter: "Local Self-Government",
  absorb: ["Local Self Government"],
  order: [T.t0, T.t1, T.t2, T.t3, T.t4],
  byPrefix: {
    [T.t0]: ["cd19db29", "b58808ca", "ce93d04f", "0ec1a935", "fb0f12d3", "5544fd2c"],
    [T.t1]: ["eb6613a4", "24231214", "433f1b62", "d6467d5f", "2f660f5a", "87a29205", "8fe203d2", "b860e5bb", "eada29ac", "f016a9cf", "00e7e8e3", "c4e8307e", "bc336842"],
    [T.t2]: ["2dfd5d6a", "dea57cc5", "a06ca8fb", "cd2ff2db", "f70fe2c6", "d474ed2d", "76b547a6", "8b161981", "84ef576b", "bc296d3d", "d693fa3d", "4f49d748"],
    [T.t3]: ["572274b9", "536c1871", "14a9d571", "ac938271", "18896e65", "ac290a7f", "61003beb", "484e489b", "6e9328a5"],
    [T.t4]: ["a18037c9", "0e1ed472", "f24f8bad", "6ae48c51", "4395c44f", "deffccb4", "b9410964"],
  },
  expected: { [T.t0]: 6, [T.t1]: 13, [T.t2]: 12, [T.t3]: 9, [T.t4]: 7 },
  total: 47,
};

export default plan;
