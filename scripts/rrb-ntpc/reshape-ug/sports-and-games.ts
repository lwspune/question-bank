/**
 * Reshape plan: RRB NTPC Undergraduate Static GK "Sports and Games" (7 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 7 stems and solutions (2026-12-22) and checked every key; all agree with the stored key and
 * no row opens with a Note. The ingest filed them under three subtopics: Sports Terms, Rules and
 * Equipment (2), Trophies, Tournaments and Venues (3) and Sportspersons and Records (2). Seven rows make
 * one page, so the single page takes a name that covers all three kinds of pairing (term to sport,
 * trophy to contest, player to first).
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 7 rows under this chapter (one in each of
 * 7 shifts), the same as the dump, so the chapter has none. Any that appears later goes on this page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  sports: "Sports Terms, Trophies and Players",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Static GK",
  chapter: "Sports and Games",
  order: [T.sports],
  byPrefix: {
    [T.sports]: ["0fd3715a", "270f41f5", "26b9001f", "31c1fcd8", "42db76b6", "4bf092c3", "64bbc3eb"],
  },
  expected: {
    [T.sports]: 7,
  },
  total: 7,
};

export default plan;
