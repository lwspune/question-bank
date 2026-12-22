/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Reasoning "Blood Relations" (48 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 48 stems and solutions (2026-12-22) and re-solved every key: all 48 stand. Every row is
 * from the 24 Graduate shifts of March 2026, exactly two a shift; 17 EASY, 31 MODERATE, none HARD.
 * The ingest used three subtopics: "Direct Relations" (9), "Coded Relations" (25) and "Coded
 * Statements and Expressions" (14). The last two are one question type here: every one of the 39
 * coded rows prints a symbol key and asks "How is X related to Y?" (none asks which statement holds,
 * which is what the SSC CGL page of that name teaches), so the split between them was arbitrary.
 * The cut is by what the answer has to pass through. Plain statements keep their page ("Direct
 * Relations", 9). The coded rows whose answer stays on the blood line (parent, grandparent,
 * sibling, aunt or uncle, nephew, cousin) are "Coded Relations" (28). The coded rows whose answer
 * passes through a marriage (wife's brother, brother's wife, son's wife's father) need one more
 * idea, that a spouse's relative and a relative's spouse are different people, so they get their
 * own last page ("Relations Through Marriage", 11). PRIVATE rows: the Graduate transcripts file
 * exactly 48 rows in this chapter, all PUBLIC. Never featured: none needed (every row is sound).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  direct: "Direct Relations",
  coded: "Coded Relations",
  marriage: "Relations Through Marriage",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  chapter: "Blood Relations",
  subject: "Reasoning",
  order: [T.direct, T.coded, T.marriage],
  byPrefix: {
    [T.direct]: [
      "635dd90a", "23db9f09", "010c72f8", "1c301a61", "3bf8aa72", "0a9e3bb7",
      "0a459fc2", "5454a6c2", "da3c2cb2",
    ],
    [T.coded]: [
      "08d328a1", "5e4367ff", "f1cbcec1", "8db901a7", "2a03c702", "14502caa",
      "dae01852", "878b2366", "1433528c", "4a3c7386", "bba206fe", "d78b572a",
      "8c9dc211", "a735572e", "1172bc5e", "39cb53d1", "d9d1d297", "fa837f9c",
      "049aa707", "ad60be64", "f24390fe", "440e6b60", "5e573118", "7141b40f",
      "7de8cee3", "9cce6e41", "0f017764", "d8dae918",
    ],
    [T.marriage]: [
      "34b81db2", "dfa2c07d", "a2f08540", "f1b19c01", "32a8e8dc", "123649cb",
      "4afcaddf", "8d2b209c", "a151f705", "ac51b9d4", "c76cb13d",
    ],
  },
  expected: {
    [T.direct]: 9,
    [T.coded]: 28,
    [T.marriage]: 11,
  },
  total: 48,
};

export default plan;
