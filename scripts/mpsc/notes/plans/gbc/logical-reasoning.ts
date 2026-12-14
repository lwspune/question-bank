/**
 * Reshape plan: MPSC Group B & C Prelims "Logical Reasoning" (228 q). Keys are MPSC's final keys, read against each stored solution; rows with no solution checked where a page features or teaches them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/glr.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Number and Letter Series",
  t1: "Coding, Decoding and Symbol Operations",
  t2: "Missing Numbers in Figures and Grids",
  t3: "Blood Relations",
  t4: "Direction Sense",
  t5: "Calendars and Clocks",
  t6: "Ranking, Order and Seating",
  t7: "Arrangement Puzzles and Truth-Tellers",
  t8: "Syllogisms, Venn Diagrams and Statements",
  t9: "Cubes, Dice and Figure Counting",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Reasoning and Aptitude",
  chapter: "Logical Reasoning",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7, T.t8, T.t9],
  byPrefix: {
    [T.t0]: ["63e61a83", "76c75f2b", "b1ecb570", "d692060f", "981e19ae", "d7050855", "0e4bd03a", "4c96387d", "57dbe542", "5b96f416", "76d7edfd", "834264ce", "890fb869", "8d923da8", "8fa2be63", "9a14c34f", "aaa116b5", "b0aab386", "d1d76633", "d5228186", "dbde3ca4", "f3245b9c", "3bd036af", "619229d9", "8aed911e", "b7f7022e", "e8b29bfb", "fa07711f", "592f16fe", "cb32ef9f", "2298c61a", "47526cae", "e653b9c8", "787fd093", "8a9f52a4", "f6c16f86", "186eed0a", "2d760cc6", "ba314418", "bfd21d90", "c27e1728", "e08c3562", "43142cce", "c88877c0"],
    [T.t1]: ["e9b5cb22", "b56efdd5", "0baf57e3", "3015ac0f", "4452f1e6", "44cfab50", "4c89557f", "514da409", "57e58a3b", "675a318d", "a6fc981c", "a804260d", "af41c891", "afe287ae", "b3927cf8", "b39e9031", "c9fa176b", "0de77b84", "4fd6df7f", "7264666f", "9506a18f", "f826e162", "390376de", "c9a31e29", "b81e8f1f", "c99724c1", "deb8365f", "2278af00", "4d37221e", "beebdd1f"],
    [T.t2]: ["023eb6af", "0b926ed9", "0c726100", "2652bc3d", "28f64645", "82051bfc", "6f3f26f2", "92b606d7", "beab992e", "38b4cd95", "4077339d", "79b016f8", "8e194b5b", "999ad2c4", "b8a9ce07", "d51ab233", "e22fb2a6", "fe996147", "7f7eb886", "d998720b", "df9ed50a", "a6aabc12", "d27b24b4", "d212e2fc", "f8d8e37b", "36d62819", "2f6791e8"],
    [T.t3]: ["36d323ef", "add19164", "c7a07b47", "da661334", "e9213025", "93c5bb65", "1dfd99e0", "6d27e20f", "dee8dbb9", "4b34dbd4", "7d61169a", "396c3369", "849f2e9c", "c92e0964"],
    [T.t4]: ["1ca70434", "277f999c", "4282b7a1", "13ab31a4", "253d0c9e", "5e52adb8", "78288665", "7efeef67", "b75f4be6", "3034aae2", "5db06cb5", "956b99e9", "5e636c33", "ba7c4dfe", "8164dfed", "d61c6fec", "71e9c206", "1c39163b", "9074d7c3"],
    [T.t5]: ["18e9a6b3", "1b16755f", "796fd85d", "cb3ae223", "7de51218", "9e6bb443", "6a1cdaae", "c1685b98", "e145eaf3", "d08d416b", "a275e538", "eb2ac0f2"],
    [T.t6]: ["ac6f7300", "77313f6d", "bc12d8da", "130ab4ae", "43ddaa6e", "c8283ab3", "50993d6d", "c3c3f701", "6a0eca44", "da8ec0c7", "5184a19a", "5dd69615", "8aa736b9", "dce28594", "1a55ddb9", "48f9a704", "885e7169", "0647b66a", "9a9fb823"],
    [T.t7]: ["036877af", "7ec6ead6", "93b730e5", "ad74a7d8", "eb05a4fa", "f9f8370c", "4c692088", "b0052d1f", "c95b26e1", "ac7132ef", "16859c0b", "a84f1976", "f2d987d9", "21fd384c", "2487289b", "a87ac5ff", "becceb3a", "c28d9341", "9ce8a398", "b7fc9a38", "0700b2c2"],
    [T.t8]: ["8b809d6d", "976b8fdd", "cf8b9c77", "4fc3455e", "7a4f4aec", "b9b9f1ce", "cfe313ff", "de0ac464", "96d164c7", "aec15eab", "013b1db7", "1fe994ca", "0d5bc962", "55519a58", "d84477ad", "3fac08e0", "6764a973", "78ce20b9", "acb4da3a", "d90c1394", "f574fc3f", "89ddc9b4", "a7c7764a", "c35ce767", "d1365f24", "d2b1ea38", "fcbfe851", "8d8d89b5", "53a244ba", "ba630f38"],
    [T.t9]: ["2919fadb", "4b6392c8", "0afffa4d", "c6f1f686", "49348f2c", "911c6c85", "b612e8c6", "2b361f59", "458b5e3c", "284b34d8", "47dbb4e7", "532a5d87"],
  },
  expected: { [T.t0]: 44, [T.t1]: 30, [T.t2]: 27, [T.t3]: 14, [T.t4]: 19, [T.t5]: 12, [T.t6]: 19, [T.t7]: 21, [T.t8]: 30, [T.t9]: 12 },
  total: 228,
};

export default plan;
