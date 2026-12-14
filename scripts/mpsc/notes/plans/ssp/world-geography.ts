/**
 * Reshape plan: MPSC State Services Prelims "World Geography" (18 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/swg.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Continents, Countries and Cities",
  t1: "Seas, Rivers, Plateaus and Winds",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Geography",
  chapter: "World Geography",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["2304d5fc", "ecc84c19", "6e1adfd3", "2891a9ec", "6c48d0b9", "73c56be7", "b253ff1f", "53ff3af3", "9ee5ac9a"],
    [T.t1]: ["b0c7b1ca", "cad2399e", "604a2c52", "01bf1fad", "3078e9b8", "3e3ac5e5", "668d778e", "fe307b68", "be68197c"],
  },
  expected: { [T.t0]: 9, [T.t1]: 9 },
  total: 18,
};

export default plan;
