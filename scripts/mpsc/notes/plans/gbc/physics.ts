/**
 * Reshape plan: MPSC Group B & C Prelims "Physics" (61 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gph.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Light, the Eye and the Sky",
  t1: "Sound",
  t2: "Electricity and Magnetism",
  t3: "Heat, Energy and Friction",
  t4: "Nuclear Physics and Radiation",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "General Science",
  chapter: "Physics",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4],
  byPrefix: {
    [T.t0]: ["09d3cf47", "6e403bb3", "3d1fa389", "771d0218", "3fccffe9", "5baa6eef", "77dcf7e1", "977e8c0d", "374063cc", "be6746bc", "cb69c4bf", "ce154633", "9510a2ed"],
    [T.t1]: ["c4a738f4", "5adaaca1", "ccaf4e08", "d333e369", "029d6759", "f7798c93", "9045f12c", "f5e63c1e", "e148a4f4", "21d50d86", "4ae39d19", "9b33e8ea"],
    [T.t2]: ["c2cbcbb6", "edd13743", "7260ff33", "17ee7792", "2aa274c2", "95e43d77", "a1b56f8f", "5bc62337", "6f7dc997", "79c676c9", "5cc349dd", "5285e908", "b0708812", "27e661a0"],
    [T.t3]: ["79434e55", "d91c69d7", "a3dcfb1a", "e2aab57a", "4ee6c2f7", "1a61c575", "81591570", "44ca7660"],
    [T.t4]: ["27a2e3b8", "8bb6596f", "2b681b77", "959bfa57", "9a5b0a07", "9db3a5ce", "62dce68e", "b2beeddb", "f7c53fa8", "6e014165", "c11fc24f", "d2855615", "782462aa", "80eb3b8e"],
  },
  expected: { [T.t0]: 13, [T.t1]: 12, [T.t2]: 14, [T.t3]: 8, [T.t4]: 14 },
  total: 61,
};

export default plan;
