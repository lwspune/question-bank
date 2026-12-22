/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Biology "Plant Biology" (15 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 15 rows and solutions (2026-12-22, notes wave) and checked every key: none disputed, none
 * flawed, no solution opens with a Note. The ingest left four subtopics besides Photosynthesis, each of
 * 1 to 3 rows. Cut here into two pages in teaching order: photosynthesis first (what it does, the
 * pigment, the two stages; 8 rows), then the plant's form and tissues (monocot and dicot features,
 * modified stems and leaves, simple and complex tissues, the edible part of a fruit and latex; 7 rows),
 * which leans on chlorophyll and food-making from the first page. PRIVATE rows: the Graduate transcripts
 * file exactly 15 rows under this chapter, the same 15 the dump holds, so none is held back.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  photo: "Photosynthesis",
  form: "Plant Form and Tissues",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Biology",
  chapter: "Plant Biology",
  order: [T.photo, T.form],
  byPrefix: {
    [T.photo]: [
      "05d81710", "09dc3cb1", "1da99dce", "59fd8fde", "6580fc18", "7dd7efe0", "8e9018cd", "906d3238",
    ],
    [T.form]: ["0897676b", "29b7649a", "589db9ee", "66ba3a3f", "b0aec047", "bdb07c21", "27ac60ea"],
  },
  expected: {
    [T.photo]: 8,
    [T.form]: 7,
  },
  total: 15,
};

export default plan;
