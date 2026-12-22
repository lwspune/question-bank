/**
 * Reshape plan: RRB NTPC Undergraduate Chemistry "Acids, Bases and Salts" (10 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 10 stems and solutions (2026-12-22) and checked every key; all agree and no row opens with
 * a Note. The ingest filed the rows under five subtopics of one to three rows each, all of them recall
 * of the same NCERT Class 10 chapter, so the chapter is one page: what acids and bases are and how pH
 * and indicators show them, what acids react to give (and the salts made from brine), neutralisation
 * at home and on the farm, and the acidic oxides behind acid rain. Never featured: none held back.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 10 rows under this chapter (one in each
 * of 10 shifts), the same as the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  reactions: "Acids, Bases and Their Reactions",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Chemistry",
  chapter: "Acids, Bases and Salts",
  order: [T.reactions],
  byPrefix: {
    [T.reactions]: [
      "1738b587", "522e7acc", "ed434da6",
      "207b67b4", "17b229b5",
      "834d6618", "7b0b5561",
      "33eebcf3", "cac3aa9a", "e5872279",
    ],
  },
  expected: {
    [T.reactions]: 10,
  },
  total: 10,
};

export default plan;
