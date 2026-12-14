/**
 * Reshape plan: MPSC State Services Prelims "Indian National Movement" (64 q). Every key re-solved.
 * Cancelled by MPSC (no key, notice; never featured): 3f62b578 (the safety-valve supporters).
 * Doubtful or opinion keys, tagged but never featured or taught as fact: 234ea153 (Simon
 * Commission "all the above"), 647f0262 (the aim of Civil Disobedience), f8a6bc9b (which movement
 * was "most effective"), e79a7d33 (the Allahabad Khilafat meeting stem), 91219ea4 (Parshuram Dal),
 * 955db053 (sugar and dhotis matched to Tilak and Lajpat Rai), 823bdb98 (which women "inspired").
 * Solutions that carry only a language note (not featured): 0c3327e3, c578df3d, c00b263e.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Early Associations and the Founding of the Congress",
  t1: "Extremists, Swadeshi and Home Rule",
  t2: "Revolutionaries in India and Abroad",
  t3: "Gandhi and the Mass Movements",
  t4: "Workers, Peasants, Women and Parties",
  t5: "Swarajists, Simon Commission and the Nehru Report",
  t6: "Cripps, Pakistan and the Transfer of Power",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "History",
  chapter: "Indian National Movement",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6],
  byPrefix: {
    [T.t0]: ["4815cbdd", "e5bfdb2b", "0c3327e3", "81fe9923", "35acd50d", "42c04eba", "98cebebb", "3f62b578", "4b2e3bf0", "aeaa803a"],
    [T.t1]: ["97baf8dd", "b7aabaa0", "6db30425", "fe09913d", "955db053", "c3b50318", "f8596a91", "4d67e04c", "5093739c", "f3d92516", "a9c03040"],
    [T.t2]: ["c63337ba", "3f1f712b", "ab68ab32", "e3928e27", "91219ea4", "f122fa3a", "ddeebdfb", "1b1e46a6"],
    [T.t3]: ["4f9671ac", "647f0262", "918773c4", "f8a6bc9b", "e79a7d33", "e8b8f1ea", "2ad2767b", "bd6a160e", "c00b263e", "9beabcf6", "9fd1ad4b"],
    [T.t4]: ["fbe06288", "3a02116c", "462e8b95", "823bdb98", "6341ca0d", "7667367f", "94c196d1", "c0d7ee2b", "5484a38e"],
    [T.t5]: ["234ea153", "6a16dba9", "813641fb", "9d79b855", "26296225", "f25acb14", "00977095"],
    [T.t6]: ["82661121", "c578df3d", "41cb605e", "265112b8", "e713d340", "17f6488e", "18d933f3", "f2473ba8"],
  },
  expected: { [T.t0]: 10, [T.t1]: 11, [T.t2]: 8, [T.t3]: 11, [T.t4]: 9, [T.t5]: 7, [T.t6]: 8 },
  total: 64,
};

export default plan;
