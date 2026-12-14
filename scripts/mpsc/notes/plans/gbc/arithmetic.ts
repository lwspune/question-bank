/**
 * Reshape plan: MPSC Group B & C Prelims "Arithmetic" (196 q). Keys are MPSC's final keys, read against each stored solution; rows with no solution checked where a page features or teaches them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gat.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Percentages",
  t1: "Profit, Loss and Discount",
  t2: "Simple and Compound Interest",
  t3: "Ratio, Partnership and Mixtures",
  t4: "Averages and Ages",
  t5: "Time and Work",
  t6: "Time, Speed and Distance",
  t7: "Numbers, HCF and LCM",
  t8: "Simplification and Word Equations",
  t9: "Mensuration, Counting, Sets and Clocks",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Reasoning and Aptitude",
  chapter: "Arithmetic",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7, T.t8, T.t9],
  byPrefix: {
    [T.t0]: ["21de7d1f", "2eac4f62", "6cf74fc1", "87af65d1", "ba493603", "dd548ae8", "ef07f554", "9efda7ce", "0d814003", "12754d1c", "3bc00b34", "4fef3349", "e184d5a2", "f9bd7f17", "0d516ff7", "35c8b8b5", "a2b02f3b", "354e8c14", "6f574b71", "eb663156", "70b1feb8", "b4dd8027", "f545df09", "45c13f55", "969cbac0", "9864d720", "ae64c875", "fb052731", "334a29d7", "657e3873"],
    [T.t1]: ["970aad8f", "31cb69eb", "72d15060", "ebe21a1f", "94c2cf8a", "be1107c4", "0e0dbfd6", "711985b4", "f2f51eda", "ad8eab4f", "6162ea49", "6d643392"],
    [T.t2]: ["1a4fd19d", "85e7dd3f", "9381384d", "fdb8c959", "b84304bc", "e22b0a6e", "2953b893", "30ed625f", "9091e927", "ce8e0f13", "031426f6"],
    [T.t3]: ["7dd72abd", "d02fecd6", "aa77dbef", "90e47951", "08045a8b", "b743bef4", "5d9ebaa6", "5887e93a", "64e3d313", "bbae0496", "54cd82cd"],
    [T.t4]: ["0ca5b3e8", "6a0428c5", "6e8322f8", "76017889", "a22ab35d", "eae4219d", "40a22ff9", "4a91966a", "9addd855", "c2cc819a", "db09a7bb", "472d769b", "78aaefb9", "ba2d8cba", "fcf631b5", "dc777bab", "0aaa3c44", "b466c80c", "ef7dee89", "8545c919", "ef9ff428", "f4ecfc43", "0c3eb49f", "d4f277c8", "884e8969", "a3fab711"],
    [T.t5]: ["189aa815", "6432bd19", "8287aae6", "d03dd20c", "15d674d7", "0a549b54", "1d6e21b3", "e0922c81", "48bece9c", "98ee65e6", "92703b03", "beb62752", "f7048b65", "ac242610", "bd9e9122", "c5861589", "a778d3cb"],
    [T.t6]: ["0de1b1c4", "7ee336bb", "8d2ef31f", "999dcac6", "a3126afa", "aed61439", "49a2209c", "17d7fcff", "297240a4", "33d0ca13", "534e4360", "a6f533d7", "1aeef4bd", "6e4f3ebd", "4ffebf31", "5edd9922", "7d01c4e5", "db33be9f", "6b836047", "cdc62bd2", "e165e55c", "b0aae4bb", "c5985621"],
    [T.t7]: ["0c103531", "47c5953d", "c52d6958", "d23a4131", "fd6bf7c1", "87a2d91f", "f83c02d5", "1211d585", "521fb320", "a28480ba", "bd2f6e63", "682b009b", "6db924fd", "f822c9fb", "70860681", "e9a809dd", "ff3c9828", "30299894", "cef0fbcd"],
    [T.t8]: ["371dd911", "43111442", "5de9bcfa", "72a62aba", "82b6cdb6", "abc92c85", "e897fda6", "e9a6ed2c", "53ce06f7", "82242c89", "b650e661", "c1db61cd", "de9820a6", "eb807654", "4ee33153", "6cf04c37", "90c7919c", "9ef2bb24", "a85282de", "c423c124", "cd84dc7b", "d9011357", "e28d0749", "e63329cb", "244c0a53", "96a53fb0", "b7b56691", "34799691", "5806e292", "e6f4f812", "d0f78fb1"],
    [T.t9]: ["25903614", "ced1497b", "5b69fd16", "bff56c7f", "0bddb0e6", "2497b707", "6256a56e", "10d7066a", "54979b8a", "eea76aac", "b656ff32", "e3d5fbee", "166b2530", "3fbbec1c", "86ed044a", "ed831f25"],
  },
  expected: { [T.t0]: 30, [T.t1]: 12, [T.t2]: 11, [T.t3]: 11, [T.t4]: 26, [T.t5]: 17, [T.t6]: 23, [T.t7]: 19, [T.t8]: 31, [T.t9]: 16 },
  total: 196,
};

export default plan;
