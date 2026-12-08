/**
 * Reshape plan: RMS CET Class 6 "Grammar" (110 q). Every key re-solved and agreed. 44b28b21, 8a309afb, be801ee0 and ce609f42 carry notices and are not featured. Five pages: nouns, verbs, articles and describing words, prepositions and joining words, sentences.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Nouns, Pronouns and Gender",
  t1: "Verbs, Tenses and Agreement",
  t2: "Articles, Adjectives and Adverbs",
  t3: "Prepositions and Joining Words",
  t4: "Voice, Speech and Sentence Types",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "English",
  chapter: "Grammar",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4],
  byPrefix: {
    [T.t0]: ["a4aa5207", "38be7edd", "3aa742cd", "75494f75", "844855e0", "ce609f42", "d5feb0a5", "d71f1dd9", "ff14b095", "4208c112", "4fe172df", "80ca3144", "9c710dd9", "a7968a1c", "b2c9c2f9", "e9043f72", "ac4dbfcb", "f42cae1b", "94ac4e94", "fd2ff624", "905e2555", "af7278ec"],
    [T.t1]: ["30c5be97", "6966d218", "b588277e", "bcc9e9a5", "f2892f85", "45aef622", "737394fe", "890ea719", "e83841cd", "632f368a", "842a9439", "b503fca4", "c5eaf60b", "e93aa4cc", "5c07dbf7", "c8f249fe", "7746d4df", "829ef5c4", "89bc1bf7", "be801ee0", "df2e6ea9", "0fb31da6", "d9ba8e04", "bd0062ad", "fb9c4e99"],
    [T.t2]: ["4ec05769", "8049fab6", "8a5a25ab", "a4977e06", "e492004d", "4017e2b4", "f648ecd0", "675aa13a", "7f82f524", "3f89023f", "ca54d12d", "d9714d27", "7e567169", "859c941e", "9b2d3777", "d3b229da", "fda75609", "135f27a9", "c3b16a96"],
    [T.t3]: ["44b28b21", "888a44a4", "8a309afb", "ac7f7a63", "d1bfbc36", "4fc0f722", "5df84200", "9c26a044", "c896171b", "c8f28949", "368152b8", "9789a75d", "1caa0cd2", "30ef7485", "4aa67614", "6ccc1748", "86d5570a", "3b93541a", "e37fb32e"],
    [T.t4]: ["6655babd", "8a92a9de", "b02d0879", "d1f14c6b", "e2412719", "7d9e1afc", "fb0f6ab5", "454355fe", "5537d57b", "cfe57ce4", "df0f2a39", "fc5be6a0", "191cf953", "a885279b", "b73ab8cd", "b942c72c", "8f4bab9c", "be6bb6ec", "a25d3b5e", "dfffde51", "4b3ed45e", "5a6138f5", "6068a8e6", "6526690f", "7619d5a9"],
  },
  expected: { [T.t0]: 22, [T.t1]: 25, [T.t2]: 19, [T.t3]: 19, [T.t4]: 25 },
  total: 110,
};

export default plan;
