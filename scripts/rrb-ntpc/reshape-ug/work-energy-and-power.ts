/**
 * Reshape plan: RRB NTPC Undergraduate Physics "Work, Energy and Power" (5 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 PUBLIC rows (2026-12-22, draft agent) and checked every key; all agree and no row opens
 * with a Note. The ingest filed them under three subtopics of one, one and three rows, each far too
 * small for a page, and all five are one-step recall on the same Class 9 chapter (the sign of work,
 * what kinetic energy depends on, power as force times velocity, and energy changing form), so the
 * chapter is one page taught in that order. Never featured: none held back.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 5 rows under this chapter (one in each
 * of 5 shifts), the same as the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  energy: "Work, Power and Energy Conversion",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Physics",
  chapter: "Work, Energy and Power",
  order: [T.energy],
  byPrefix: {
    [T.energy]: ["c01e8ae2", "56739278", "0a34741a", "44602a43", "e104fdf7"],
  },
  expected: {
    [T.energy]: 5,
  },
  total: 5,
};

export default plan;
