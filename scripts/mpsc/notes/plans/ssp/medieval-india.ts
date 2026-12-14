/**
 * Reshape plan: MPSC State Services Prelims "Medieval India" (37 q). Every key re-solved.
 * Owner notice (grace in mocks; never featured): 4d87d353 (Muslim landholders paid ushr, not
 * zakat, and no option says so).
 * Not featured: 61a2781b (its statement ii is garbled), and 95eb30f9, 3729ab62, faed74e6,
 * 72e46f55, 0ba36cf5, efaaab80 (no stored solution).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Early Medieval Kingdoms, Vijayanagar and the Deccan",
  t1: "The Delhi Sultanate",
  t2: "The Mughals",
  t3: "Later Mughals, Marathas and Composite Culture",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "History",
  chapter: "Medieval India",
  order: [T.t0, T.t1, T.t2, T.t3],
  byPrefix: {
    [T.t0]: ["67333acd", "11ce3088", "d7c8a704", "8eda32c3", "6a23ea9c", "e2344a01", "4fd6160b", "810fe33a"],
    [T.t1]: ["95eb30f9", "3729ab62", "a27b40be", "ad0211a2", "1676f494", "db5cf6c7", "d17688c7", "4d87d353", "10f8bb3e", "e2966385", "f30f0a09"],
    [T.t2]: ["ae09673c", "72e46f55", "79bf539b", "61a2781b", "67690945", "6453a3b2", "edf4a4b1", "fab8d913", "dcaf0eab", "efaaab80"],
    [T.t3]: ["4e774568", "8869793d", "caa662c3", "dddbb048", "e133efa4", "faed74e6", "ee4eee32", "0ba36cf5"],
  },
  expected: { [T.t0]: 8, [T.t1]: 11, [T.t2]: 10, [T.t3]: 8 },
  total: 37,
};

export default plan;
