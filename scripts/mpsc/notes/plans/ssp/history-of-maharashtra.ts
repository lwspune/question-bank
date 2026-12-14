/**
 * Reshape plan: MPSC State Services Prelims "History of Maharashtra" (28 q). Every key re-solved.
 * Cancelled by MPSC (no key, notice; never featured): e0a26742, 5b21f569, c8fbf85b, d28a6384.
 * Owner notice (never featured): 74c379b1 (the Kolhapur "Lok Sabha" could not be checked).
 * Keys that could not be confirmed from a second source, tagged but never featured or taught as
 * fact: 0882d946, fa41f952, be485b74, 270f6357, 73e50563, d08b57c4, 47241452, 552f7b87.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Saints and Social Reformers",
  t1: "The Non-Brahmin Movement and Rural Maharashtra",
  t2: "Bombay, the Freedom Struggle and Samyukta Maharashtra",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "History",
  chapter: "History of Maharashtra",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["c57cd701", "b7511337", "31fee60a", "4f74a3ce", "e891efcc", "270f6357", "73e50563", "e0a26742", "5b21f569", "d08b57c4", "47241452", "d28a6384"],
    [T.t1]: ["d3344515", "c099d7bb", "c8fbf85b", "4bdb2f67", "74c379b1", "e17e9b7f", "90457904"],
    [T.t2]: ["36e477de", "0882d946", "4b1baaf2", "73ace20a", "fa41f952", "be485b74", "4f64502e", "552f7b87", "b5b6c890"],
  },
  expected: { [T.t0]: 12, [T.t1]: 7, [T.t2]: 9 },
  total: 28,
};

export default plan;
