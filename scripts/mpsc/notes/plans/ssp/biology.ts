/**
 * Reshape plan: MPSC State Services Prelims "Biology" (105 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sbi.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Cells and Enzymes",
  t1: "Genes and Heredity",
  t2: "Respiration and Photosynthesis",
  t3: "Plant Physiology and Reproduction",
  t4: "Plant Groups and Crop Diseases",
  t5: "Useful and Medicinal Plants",
  t6: "Classification and Microbes",
  t7: "Animal Kingdom and Evolution",
  t8: "Blood, Heart and Kidneys",
  t9: "Hormones, Digestion and Reproduction",
  t10: "Bones, Muscles and Nerves",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "General Science",
  chapter: "Biology",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7, T.t8, T.t9, T.t10],
  byPrefix: {
    [T.t0]: ["f04d243e", "06ae644c", "824c507f", "af0ed785", "705e6d2b", "1d7c497b", "514ff278", "13fc40b0", "76fae65c", "56bb2cf7", "98af2456"],
    [T.t1]: ["c18f5c77", "78bcb7e2", "53ea31fc", "7d124879", "d2a32c9f", "3d623d24", "0220cf12", "8063e0b0", "532026f9", "ea24ada9"],
    [T.t2]: ["ae321b8e", "c6e92af5", "55646d51", "ad2764d2", "6d1b7ef2", "38cfb292", "993b43e0", "faf257e6"],
    [T.t3]: ["2c00af8d", "858df6ee", "92c59c4b", "777ed4c9", "31f4611e", "47b1b774", "a2b8f53f", "a5b3ff3b", "15a27a84", "b2a50401", "be560e84", "dcdf7e74"],
    [T.t4]: ["3ffa4a9e", "8bb54c96", "feeac1b8", "5af26fff", "e23c26b1", "4994ddfe", "b70bfb6f"],
    [T.t5]: ["030000e8", "46c1f0e3", "bc34769d", "cc05297d", "3cd0b70d", "c43fa217", "5012b944"],
    [T.t6]: ["822f4c0a", "59d212c5", "60ea838a", "f1e4f920", "5edfd82d", "81ccdb73", "0e3f714c", "c9d7e183"],
    [T.t7]: ["fa128376", "6b58c116", "391f2afb", "e145ad8c", "7d2fa947", "754731e9", "77c4589a", "adde6a4c", "86800b39", "764ff6bd", "369032c1"],
    [T.t8]: ["66dd7d85", "79ddb647", "a3f130a9", "dabd4d0c", "600d3670", "8311e628", "0843d672", "cffedb59", "f4bc64e3", "b7878430"],
    [T.t9]: ["b9d220c0", "5684e929", "7a0375c1", "86dcd1aa", "25aed124", "e7ec9624", "7e76302e", "502cf082", "fff981d9", "6eb55df6", "1591d2fb"],
    [T.t10]: ["d99c2e60", "1fc66d68", "a1c60859", "fac75f33", "55e1a209", "9b94224a", "42d3e0fd", "83505d97", "ad1b971d", "05082db9"],
  },
  expected: { [T.t0]: 11, [T.t1]: 10, [T.t2]: 8, [T.t3]: 12, [T.t4]: 7, [T.t5]: 7, [T.t6]: 8, [T.t7]: 11, [T.t8]: 10, [T.t9]: 11, [T.t10]: 10 },
  total: 105,
};

export default plan;
