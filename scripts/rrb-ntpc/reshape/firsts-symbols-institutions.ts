/**
 * Reshape plan: RRB NTPC (Graduate) Static GK "Firsts, Symbols and Institutions" (5 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 rows (2026-12-22, notes wave) and checked every key; all agree and no row opens with a
 * Note. The move filed four rows under "Institutions, Organisations and Headquarters" (ASEAN, SCO,
 * the SDGs, ICAR-CIFE) and one under "Famous Personalities and Titles" (Silicon Valley of India,
 * a city's title). Five rows make ONE page, so the city-title row joins the institutions rows on a
 * page renamed to hold both. No PRIVATE row is known: the dump's 5 rows equal the manifest's count.
 * If the dry run names one, file it here (the chapter has one page).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  organisations: "Organisations, Institutes and City Titles",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Static GK",
  chapter: "Firsts, Symbols and Institutions",
  order: [T.organisations],
  byPrefix: {
    [T.organisations]: ["0a7b14f2", "f03b4afe", "0b000bf5", "877731b5", "9b4704cb"],
  },
  expected: {
    [T.organisations]: 5,
  },
  total: 5,
};

export default plan;
