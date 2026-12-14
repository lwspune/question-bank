/**
 * Reshape plan: MPSC Group B & C "Socio-Religious Reform Movements" (48 q). Every key re-solved.
 * Never featured: 23457095 and f24b09a9 (no key in the bank; 23457095 prints 1816 for Karve's 1916
 * university), bb8097d1 (carries MPSC's notice: the Paramahansa Sabha also worked for women's
 * education and widow remarriage, so "only c" is short), c43a975f (key "None of the above"; the
 * clues fit Gopal Hari Deshmukh closely enough to be doubtful), 3b546033 (key includes "teaching
 * singing to women"; not taught as a fact) and 222cb24a (the Kaisar-i-Hind year is not certain).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Brahmo Samaj, Arya Samaj and Reform in Bengal",
  t1: "Early Reform in Maharashtra: Sabhas and Journals",
  t2: "The Prarthana Samaj",
  t3: "Phule, Shahu and the Non-Brahmin Movement",
  t4: "Women Reformers and Women's Institutions",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "History",
  chapter: "Socio-Religious Reform Movements",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4],
  byPrefix: {
    [T.t0]: ["3f0757f3", "22ff2023", "2cf85e14", "7757a6c5", "23982060", "934a74d0", "a643f46c", "b17d4029", "2cd0b654"],
    [T.t1]: ["3173f59b", "bb8097d1", "134eb3bd", "aaf1b6bf", "8e90929d", "3a099d25", "9ea9d361", "0a2bf0ac", "c43a975f", "699b0efe"],
    [T.t2]: ["3153a5bd", "b54d33ff", "b3227139", "f24b09a9", "74381f86", "6ba167f2", "208357be", "75c64b65"],
    [T.t3]: ["81fba28a", "e6a2eff8", "e627decc", "247e9dd3", "c3f09673", "525b9627", "0af79e99", "9edebd81", "c0751975", "88ea0184", "043b4186"],
    [T.t4]: ["3fba98ec", "4fd1e034", "507cf106", "5eab47cf", "9afc2d8a", "23457095", "3b546033", "95316abf", "da23d2be", "222cb24a"],
  },
  expected: { [T.t0]: 9, [T.t1]: 10, [T.t2]: 8, [T.t3]: 11, [T.t4]: 10 },
  total: 48,
};

export default plan;
