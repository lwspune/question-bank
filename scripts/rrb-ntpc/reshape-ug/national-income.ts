/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Economics "National Income, Growth and
 * Development Indicators" (51 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 51 rows (2026-12-22). No row asks a national income formula: the ingest's seven subtopics
 * are re-cut into six teaching pages. The three economic sectors (all seven sector rows), industrial
 * policy from 1956 to Make in India (the one Industrial and Manufacturing Policy row and the private
 * sector growth row folded in), the 1991 crisis and the LPG reform package, globalisation and what it
 * did, poverty and unemployment (both poverty subtopics' poverty-line, MPI and unemployment rows), and
 * human development (HDI, GII, the capability approach, SDG 7, the one Gross Enrolment Ratio row).
 * No row opens with a Note. Never featured: 143a09f1 (its "NOT resulted" answer is a judgement call)
 * and 8284d4e0 (a single World Bank figure that is hard to check).
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 51 rows in this chapter, the same as
 * the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  sectors: "Sectors of the Economy",
  industry: "Industrial Policy and Reforms",
  reforms: "The 1991 Crisis and LPG Reforms",
  globalisation: "Globalisation and Its Effects",
  poverty: "Poverty and Unemployment",
  hdi: "Human Development Indicators",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Economics",
  chapter: "National Income, Growth and Development Indicators",
  order: [T.sectors, T.industry, T.reforms, T.globalisation, T.poverty, T.hdi],
  byPrefix: {
    [T.sectors]: [
      // was National Income and Sectoral Composition
      "2ce88a46", "2ffcbddb", "3c31b80a", "61b6a250", "6c43d153", "d49f55e3", "eaddf0d9",
    ],
    [T.industry]: [
      // was Industrial Policy and Reforms
      "15d038d8", "1ebe2111", "80fd5318", "8203950e", "844d1682", "a04ea97a",
      // was Industrial and Manufacturing Policy
      "dd1041ec",
      // was Globalisation and LPG Reforms: private industry's growth after 1991
      "38c94e9e",
    ],
    [T.reforms]: [
      // was Globalisation and LPG Reforms: the crisis, the package and its aims
      "40d3c963", "92451b54", "6cacb3c0", "b10978e4", "0dd7548d", "e05d3637", "4e3b885a", "e73ee9fb",
      "1951a6fa", "fc4cf0ac",
    ],
    [T.globalisation]: [
      // was Globalisation and LPG Reforms: meaning, drivers and effects
      "1fb0ba57", "cf8c8826", "d7853933", "c27b83ae", "c42cf5f2", "143a09f1", "3fd128af", "c0759277",
    ],
    [T.poverty]: [
      // was Poverty, Unemployment and Human Development
      "f7320f71", "58baadf2", "8284d4e0", "9d231212", "b5b0dad8", "d7a39b6a",
      // was Poverty, Employment and Human Development
      "66c27147", "599e4616", "e4f2e0f5",
    ],
    [T.hdi]: [
      // was Poverty, Employment and Human Development
      "3208debc", "8bcd610b", "d39a5873", "cdd1446d", "5733137c", "b4a776b3", "00423d1f",
      // was Poverty, Unemployment and Human Development
      "b4361fc0",
      // was Economic Curves, Indices and Statistical Reports
      "90436b75",
    ],
  },
  expected: {
    [T.sectors]: 7,
    [T.industry]: 8,
    [T.reforms]: 10,
    [T.globalisation]: 8,
    [T.poverty]: 9,
    [T.hdi]: 9,
  },
  total: 51,
};

export default plan;
