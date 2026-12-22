/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Embedded Figures and Pattern Completion" (12 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 12 stems, figures and solutions (2026-12-22) and checked every key against the option
 * pictures: all 12 keys stand, no row carries a Note and none is flawed as printed. The chapter has
 * no PRIVATE rows: the CHSL transcripts file exactly 12 rows here, the same 12 the dump shows.
 * The ingest's two subtopics hold 10 rows (Embedded Figures) and 2 (Pattern Completion). Two rows
 * cannot carry a page, and both kinds are settled the same way (look for one telling feature in the
 * options, then check the rest line by line), so the chapter is ONE page. Its concepts split the
 * rows by method: strike by the rarest feature, trace every line, and reflect in a line of symmetry.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  hidden: "Hidden Figures and Missing Pieces",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Embedded Figures and Pattern Completion",
  subject: "Reasoning",
  order: [T.hidden],
  byPrefix: {
    [T.hidden]: [
      // Embedded Figures (old subtopic)
      "0394115d", "03de21b2", "45dbb76f", "64355fcb", "8d393e07", "b66d679b", "c4620f98", "e5dd9416",
      "88b34ad8", "9ea84454",
      // Pattern Completion (old subtopic)
      "8db2e112", "deadcf93",
    ],
  },
  expected: { [T.hidden]: 12 },
  total: 12,
};

export default plan;
