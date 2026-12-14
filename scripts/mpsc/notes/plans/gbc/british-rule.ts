/**
 * Reshape plan: MPSC Group B & C "Modern India: British Rule" (79 q). Every key re-solved.
 * No key in the bank (never featured): 0a831944 (Colebrooke did not found the Asiatic Society, so no
 * option is right), 16dcb734 (the Indian Penal Code is 1860, not among the printed years),
 * 85e961a4, c57d8428. MPSC notices (never featured): 4352f999, 53a5db39, 702fd4ee.
 * Doubtful keys, tagged but never featured or taught as fact: b4dc6f41 (an Inam Commission of
 * 1828 under Bentinck; the known Inam Commission is Bombay's of 1852), 5812f33f (Gita
 * translation paired with Cornwallis; Wilkins's translation is 1785, under Hastings),
 * 28a1f6ab, 3160e7aa, c182c13b, b776deb9, f0003842, 4b31e72a, 1135fd90, dd2fa103, 37c5aa63.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Expansion of Company Rule and the Governors-General",
  t1: "Acts, Administration and Education",
  t2: "Land Revenue Systems and Famines",
  t3: "Economic Impact: Drain, Deindustrialisation and Industry",
  t4: "Railways, Telegraph and Transport",
  t5: "The Revolt of 1857",
  t6: "Tribal and Peasant Uprisings",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "History",
  chapter: "Modern India: British Rule",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6],
  byPrefix: {
    [T.t0]: ["9802d411", "6decc018", "504cf027", "37c5aa63", "5812f33f", "dd8e8b7c", "6877239b", "b4dc6f41", "ea97c254", "65db1af9", "3d4993cf"],
    [T.t1]: ["3e50cf8a", "f70b314a", "921f1cf3", "8936fdfe", "6606f165", "16dcb734", "6fb18d53", "454ca784", "71e5c12f", "85e961a4", "ed2e1cc2", "0a831944", "564389be"],
    [T.t2]: ["3da0a1bf", "55577d29", "78845848", "cdd2f9e1", "d8f32214", "dd2fa103", "4352f999", "8bf0472b", "9da49c75", "2606d400", "9cad36f7"],
    [T.t3]: ["6591d67b", "d0da5b09", "31e92125", "53a5db39", "f0003842", "1688a37a", "d7cea4b7", "f7006e99", "de653aa7", "749a678b", "086b30f4", "4b31e72a"],
    [T.t4]: ["d1dcb4e9", "54c6d50f", "b9152c7e", "ce7ea9b0", "7c1fdb3b", "28a1f6ab", "b6c0969c", "3160e7aa", "c57d8428", "702fd4ee", "c182c13b"],
    [T.t5]: ["04ed08f3", "2c2bb3b1", "8285e93c", "12a322e9", "95a17d26", "7edf8f33", "7e43c6c5", "e4858288", "0f14fc8a", "c31b6835", "1135fd90"],
    [T.t6]: ["09863fc4", "2d5fa2f6", "896671fb", "ba0ddb31", "4609b72a", "468aa4df", "b776deb9", "e1e7721a", "26508010", "d166e2b5"],
  },
  expected: { [T.t0]: 11, [T.t1]: 13, [T.t2]: 11, [T.t3]: 12, [T.t4]: 11, [T.t5]: 11, [T.t6]: 10 },
  total: 79,
};

export default plan;
