/**
 * Reshape plan: RRB NTPC Undergraduate CBT 1 Physics "Heat and Thermodynamics" (5 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 PUBLIC rows (2026-12-22, draft agent). Four sit in "Modes of Heat Transfer" and one in
 * "Temperature and Thermometry" (the anomalous expansion of water). Five rows is one page: all of them
 * are one-step recall on how heat moves and how water behaves near 4 degrees C. Keys all check out; no
 * row is held back from featuring. The PUBLIC dump shows no PRIVATE rows; any PRIVATE row of this
 * chapter belongs on this one page whatever its old subtopic.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  transfer: "Heat Transfer and Anomalous Expansion",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Physics",
  chapter: "Heat and Thermodynamics",
  order: [T.transfer],
  byPrefix: {
    [T.transfer]: ["11c69c10", "197df911", "1be78e01", "4a41c2f4", "b5b8128a"],
  },
  expected: {
    [T.transfer]: 5,
  },
  total: 5,
};

export default plan;
