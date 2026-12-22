/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Biology "Genetics and Evolution" (6 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 6 rows (2026-12-22). The ingest filed every one under Heredity and DNA, and six rows make
 * one page, so the name stays: what DNA is built from and what a gene is (three rows), Mendel's
 * dominant and recessive traits with the genotypes behind them (two rows), and incomplete dominance
 * (one row). Every key checked; none disputed, no row flawed as printed, no solution opens with a Note.
 *
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 6 rows in this chapter (one each in
 * u1-2026-05-07-s2, -05-07-s3, -06-18-s1, -06-20-s1, -06-20-s2, -06-20-s3), the same as the dump, so
 * the chapter has none. Were one to appear, Heredity and DNA goes to the one page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  heredity: "Heredity and DNA",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Biology",
  chapter: "Genetics and Evolution",
  order: [T.heredity],
  byPrefix: {
    [T.heredity]: [
      "208f2351", "2c295394", "dcd569b3",
      "aa638351", "c3e22709",
      "d9fb2cf2",
    ],
  },
  expected: {
    [T.heredity]: 6,
  },
  total: 6,
};

export default plan;
