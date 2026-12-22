/**
 * Reshape plan: RRB NTPC (Graduate) General Awareness Economics "National Income, Growth and
 * Development Indicators" (42 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 42 rows and solutions (2026-12-22) and checked every key by hand. Every key agrees.
 * Three rows open with a Note and are tagged but never featured: 0df3f018 (the tentative key gave
 * D, the stored key is C, the Industrial Entrepreneurs Memorandum), 5745f250 (mining and capital
 * goods both slowed in the 1990s) and 929622dc (industry and services both gained share by 1990).
 * The ingest spread the rows over seven subtopics, two of them a single row, and two near-twins
 * ("Poverty, Unemployment and Human Development" and "Poverty, Employment and Human Development").
 * Cut here into five pages in teaching order: the sectors and how GDP and national income are
 * built; growth, development and the HDI; poverty lines, schemes and unemployment; the 1991 crisis
 * and the LPG reforms; and industrial policy, last because it uses the reform words taught before.
 *
 * PRIVATE rows: the dump's 42 rows equal the manifest's count, so none is known. If the main
 * session's dry run names one, file a row from "National Income and Sectoral Composition" on the
 * sectors page, "Economic Indices and Reports" on the development page, "Poverty, Unemployment and
 * Human Development" or "Poverty, Employment and Human Development" on the poverty page (on the
 * development page if its stem is about the HDI or human development), "Globalisation and LPG
 * Reforms" on the LPG page, and "Industrial Policy and Reforms" or "Industrial and Manufacturing
 * Policy" on the industry page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  sectors: "National Income and Sectoral Composition",
  development: "Growth, Development and Human Development",
  poverty: "Poverty and Unemployment",
  lpg: "Globalisation and LPG Reforms",
  industry: "Industrial Policy and Reforms",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Economics",
  chapter: "National Income, Growth and Development Indicators",
  order: [T.sectors, T.development, T.poverty, T.lpg, T.industry],
  byPrefix: {
    [T.sectors]: [
      "18daf799", "5cb43561", "9aaa0f6d", "ba20dfbf", "fb47620d",
      "571d45aa",
      "929622dc", "b658ea8d", "efed2ed7",
    ],
    [T.development]: [
      "7014336b", "1a5e5271", "27252d57",
      "3283b9f8", "3ce2f710", "ebea09fb",
      "a68be891",
    ],
    [T.poverty]: [
      "26462720", "e0e19dcd",
      "0f2e080e", "a996758a", "a453d26b", "a4674fb7",
      "a2d05f17", "d9030cb7", "72aa0bfd",
    ],
    [T.lpg]: [
      "e771133c", "3c7f1ef9",
      "ade4b208", "15043003", "25b85cc2", "b471c8fe",
      "8a78c0ac", "30899a42", "f0ba992f",
    ],
    [T.industry]: [
      "fa058868", "0df3f018", "d98dcded", "95e6d224",
      "8b375e23", "a7104e0f",
      "2359ec1f", "5745f250",
    ],
  },
  expected: {
    [T.sectors]: 9,
    [T.development]: 7,
    [T.poverty]: 9,
    [T.lpg]: 9,
    [T.industry]: 8,
  },
  total: 42,
};

export default plan;
