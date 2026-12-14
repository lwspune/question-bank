/**
 * Reshape plan: MPSC Group B & C "History of Maharashtra" (94 q). Every key re-solved.
 * No key in the bank (never featured): 8f7aeb3a (RMMS; no option marked), eb8217e8 (Phadke's
 * department; no option marked), 4f90f92c (women reformers in order; no option marked).
 * MPSC-key notices (never featured): e4d733af (Khadilkar followed Tilak and then Gandhi),
 * cbd3a5a1 (Agarkar and Varhad Samachar).
 * Doubtful keys, tagged but never featured or taught as fact: 8fd209a8 and 61918212 (Rango
 * Bapuji was never handed over: he escaped, and 344cac71's key says he was not hanged),
 * 9b6e02fe, 3038ac95, ebcf1e52, eb11d38f (the 1946 Belgaum meeting formed the Samyukta
 * Maharashtra Parishad, not the Samiti of 1956), 17757fcb, aabe002e, 97a3b199.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Associations, Education and the Bombay Reformers",
  t1: "The Revolt of 1857 in Maharashtra",
  t2: "Reformers of Maharashtra",
  t3: "Women Reformers and Maharshi Karve",
  t4: "Shahu Maharaj and the Non-Brahmin Movement",
  t5: "Newspapers, Literature and Drama",
  t6: "Labour, Peasant and Co-operative Movements",
  t7: "Revolutionaries, Freedom Struggle and Samyukta Maharashtra",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "History",
  chapter: "History of Maharashtra",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7],
  byPrefix: {
    [T.t0]: ["09efefe0", "489b2e59", "f99efa37", "41bfded6", "97a3b199", "991e4426", "cd3aa3ae", "3b88a1dd", "b6a466a4", "edd4705b", "e20a969a", "c786ad78", "606e13b9"],
    [T.t1]: ["2ef90ce7", "344cac71", "6090ce0d", "8fd209a8", "6d8191dc", "5bfd767c", "61918212", "29d28e89", "bb605e89", "54562e5e", "7c4c3ac7"],
    [T.t2]: ["352df9ff", "f2e41123", "09fdac39", "89e1d615", "aabe002e", "5171672b", "ccfc029e", "dd64f70b", "e98051e4"],
    [T.t3]: ["3038ac95", "25eee58b", "d500a209", "fdf18f68", "86256357", "fde8945a", "afec7f44", "d5b8f34c", "4f90f92c"],
    [T.t4]: ["68b7d3be", "d6c2e27a", "d5904d88", "1b2d090c", "79267c9e", "785481e7", "d87e8264", "b487b03f", "56db5519", "5ffb7cc1"],
    [T.t5]: ["d66007a9", "f30dd876", "74d9aa3e", "7fcd4108", "a00dc1e4", "b8777a64", "cbd3a5a1", "ae604c7c", "4b10582e", "e9b20e24", "9b6e02fe", "d1eb8a29", "3c46d14f", "e4d733af"],
    [T.t6]: ["bf915921", "e811db6a", "cace682f", "8b5ddf8e", "9cea3d2d", "ef6222ce", "380664e0", "f51a398f", "b65d88d4", "8f7aeb3a", "f9b81c1b", "17757fcb", "26fccf3f", "cab3ea73", "ebcf1e52"],
    [T.t7]: ["d2053d4f", "eb8217e8", "56500ce4", "f59b19f8", "ef87e9db", "414ef1dd", "15bcabbd", "f7ae0066", "fe31bda7", "f97c08bf", "25082ade", "eb11d38f", "ffdd005b"],
  },
  expected: { [T.t0]: 13, [T.t1]: 11, [T.t2]: 9, [T.t3]: 9, [T.t4]: 10, [T.t5]: 14, [T.t6]: 15, [T.t7]: 13 },
  total: 94,
};

export default plan;
