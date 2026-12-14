/**
 * Reshape plan: MPSC State Services Prelims "Geography of Maharashtra" (32 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sgm.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Relief, Rivers and Climate",
  t1: "Soils, Farming and Resources",
  t2: "Population, Districts and Transport",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Geography",
  chapter: "Geography of Maharashtra",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["44f51a42", "c97f10c8", "5fee668d", "caa1d724", "c2dad0c5", "7d04c10f", "3bf483f0", "7a43ad3d", "441d55a1", "7adb005f"],
    [T.t1]: ["181ffe8f", "2778a765", "33c92093", "59964fd9", "6367858c", "cc751ca4", "ab7c8823", "4b4c8a9b", "13b813da"],
    [T.t2]: ["9d33c7aa", "1d197ee9", "2f760a53", "4f0909f3", "4ee56580", "310b3f93", "e23384af", "a3b863b7", "76907052", "04ed972d", "f8cf1156", "b884e987", "b98716d8"],
  },
  expected: { [T.t0]: 10, [T.t1]: 9, [T.t2]: 13 },
  total: 32,
};

export default plan;
