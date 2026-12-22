/**
 * Reshape plan: SSC CHSL Tier I Biology "Human Physiology" (10 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 10 rows and solutions (2026-12-22) and checked every key. All 10 come from the 2025 shifts
 * (November 2025) and all are EASY one-fact questions, spread over five small subtopics. Two pages:
 * the food tube, its enzymes and the urine path, with the two organs a living donor can give
 * (5 rows: three digestive, one excretory, one organ donation), then blood, the heart and the brain
 * (5 rows: four circulatory and lymphatic, one nervous system). PRIVATE rows: the CHSL transcripts
 * file exactly 10 rows here, all PUBLIC, none held. No row is flawed, none carries a Note, no key is
 * disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  digestion: "Digestive and Excretory Systems",
  blood: "Blood, Heart and Brain",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Biology",
  chapter: "Human Physiology",
  order: [T.digestion, T.blood],
  byPrefix: {
    [T.digestion]: ["4954af62", "535fc9ac", "dbc4beb6", "3cdb0d20", "2f5025ee"],
    [T.blood]: ["2ed87c69", "defac870", "6ea3cc08", "faf3015f", "d90f7fa8"],
  },
  expected: {
    [T.digestion]: 5,
    [T.blood]: 5,
  },
  total: 10,
};

export default plan;
