/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Static GK "Sports and Games" (6 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 6 rows (2026-12-22, notes wave). The ingest left three subtopics: sportspersons and records (3),
 * trophies, tournaments and venues (2) and sports terms, rules and equipment (1). Six rows make one page,
 * so all three fold into it: India's Olympic firsts and players' nicknames, then the National Games and the
 * domestic cricket trophies (both "which year, which city" questions), then the basketball defence row.
 * No row carries a Note and no key is disputed. No PRIVATE row is known: the dump's 6 rows equal the
 * manifest's count.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  games: "Sports Firsts, Trophies and Rules",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Static GK",
  chapter: "Sports and Games",
  order: [T.games],
  byPrefix: {
    [T.games]: ["0b867abe", "2d02603f", "3b22a930", "b6a488f9", "c10b0c34", "cf54bace"],
  },
  expected: {
    [T.games]: 6,
  },
  total: 6,
};

export default plan;
