/**
 * Reshape plan: MPSC State Services Prelims "Human and Economic Geography" (26 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/she.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Farming, Industry and Energy",
  t1: "People, Settlements and Cities",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Geography",
  chapter: "Human and Economic Geography",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["4a988eec", "a506bc3c", "271948dd", "58322892", "0a32d6df", "6592d59c", "68e4a134", "45d684da", "c13164ef", "7e68ca88", "14dd5bcd", "78a5bf2d", "7cd0a897", "16b42bde"],
    [T.t1]: ["c31d88a9", "1a676ba1", "d9df23b6", "f7aa8e98", "fb7661d6", "88e3954d", "648f6aa5", "45f9d313", "c78d1e25", "1e49b111", "e7912c2b", "569eaae6"],
  },
  expected: { [T.t0]: 14, [T.t1]: 12 },
  total: 26,
};

export default plan;
