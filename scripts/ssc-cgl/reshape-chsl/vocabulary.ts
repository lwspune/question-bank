/**
 * Reshape plan: SSC CHSL Tier I English "Vocabulary" (210 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 210 rows (2026-12-22, notes wave). The ingest left sixteen subtopics, eleven of them under
 * 8 rows, so the themed synonym and antonym groups fold into one Synonyms and one Antonyms page; the
 * homophone, homonym, confusable-pair and word-meaning rows share a page; one-word substitution and
 * spelling keep a page each. One row is flawed as printed (b8bdbfd2, carries a Note).
 */
import type { ReshapePlan } from "../reshape";

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "English",
  chapter: "Vocabulary",
  order: ["Synonyms", "Antonyms", "Homophones and Word Meaning", "One-Word Substitution", "Spelling"],
  byPrefix: {
    "Synonyms": [
      "50fab6d1", "61b79c92", "6bad7120", "8c847b4d", "ad196a4a", "ad1e2c8f", "afa1ecce", "d213a79c", "ea3460d2", "fbd7e79c",
      "c1f5fccc", "f6396d02", "b7b28177", "3b9bfc0c", "88565b54", "32756f45", "701d6111", "381b108a", "446058ca", "5cda2edb",
      "60d0feb0", "74dc38de", "7b423aa1", "8357d442", "97c078f7", "a7ab303c", "bbbf1ae6", "ed7893cd", "bef7b9ee", "d1d965ab",
      "6ca839ab", "15efe984", "64e43aee", "9e13b83d", "b68a3133", "4d8aa3ba", "eb63929c", "2adf8113", "f7a401d1", "d0014a5b",
    ],
    "Antonyms": [
      "07148e1e", "2dd42bbe", "36eca1ae", "5207b406", "7ac1b644", "7bb82708", "7c5b564d", "b2111eaa", "b373ac4b", "be4c405a",
      "c9d42190", "cac4b33c", "daa8526e", "e9e7a288", "ec5dd5d3", "8afdc6dc", "b0e11a27", "0e441111", "15bc62a9", "22db2d1e",
      "3aff2fbd", "504addd3", "5e2de471", "63db6622", "6e0cfa86", "750bb587", "7850f767", "8e44b458", "9a29b5bd", "bed58c28",
      "ccfdf62a", "d66d3ded", "1a02cb74", "cd2b9e27", "0e5c67c1", "dd6a0379", "959cb877", "83e30f8b", "ea1cc27b", "47d2b3da",
      "0b1e9aab", "1b9a8c80", "55774adf", "6e99d290", "7f166d38", "92bba62b", "ad98cc77", "bebc265e", "c4dacbdc", "e0ff6721",
      "218e9880", "1e2e6c3b", "8c6ac246", "99b648b1", "227cb49c", "643f57bc", "8a361997",
    ],
    "Homophones and Word Meaning": [
      "0ba3d90a", "20f248e4", "474136dc", "9805559c", "b4d17bf2", "c05213b0", "e2f16056", "f367d9b1", "807b6050", "48837e5a",
      "22e73628", "54717c01", "6561c7e9", "65f31e13", "82290cdd", "92957ca9", "bed6ef7f", "1b0b441b", "23265678", "311b8152",
      "32230305", "4fc3770d", "828b015a", "98a29a26", "9fd8c5f2", "36bca169", "5949abcf", "5e63b8ff", "67a43e77", "d55e2834",
      "51fd1fdf", "54835c4f", "5a923bd4", "8116e97d", "af94a6a2", "dd4fdd38",
    ],
    "One-Word Substitution": [
      "3264f18d", "37c42632", "6fd4520f", "7ba7e3fb", "9588f6fb", "aa71150e", "c3f977aa", "cdf9437f", "d8e50b99", "e09d259e",
      "e3727470", "e83ef8bc", "501566f6", "6e01362f", "7b4ff8ec", "82b88a60", "82f40b3b", "91275d39", "b8bdbfd2", "c40a47f8",
      "dd8625e6",
    ],
    "Spelling": [
      "55c5c611", "8dfef7d5", "a0479fee", "c113ab5f", "c4d562b0", "094328a2", "0da32f4b", "10e811c3", "6fa80e55", "726d6220",
      "88b149af", "e5d35c5d", "f5701474", "0b78060f", "123b5627", "14fdb446", "512bd746", "95a97d8a", "b1dcca98", "64b5d8d4",
      "908745f2", "9a6be8a1", "0469dab8", "d3fc104b", "fd6c328d", "f63c2d46", "87745167", "8f7219b0", "b1155816", "f230d590",
      "0470add6", "05811a46", "3111f461", "3689939c", "42cd74ed", "5045eb50", "5673b5b9", "56b40a55", "5db0aa94", "6213670c",
      "6e690b5d", "7601326c", "7d44309b", "8e7a89fb", "9098455d", "925be712", "953acb0e", "de4b7f2d", "f6062122", "0356beef",
      "3ee160b6", "55b26408", "6ebc1d7c", "77e91c9f", "8de989f8", "d2859d39",
    ],
  },
  expected: {"Synonyms": 40, "Antonyms": 57, "Homophones and Word Meaning": 36, "One-Word Substitution": 21, "Spelling": 56},
  total: 210,
};

export default plan;
