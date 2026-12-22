/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Geography "Climatology, Atmosphere and
 * Weather" (7 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 7 rows (2026-12-22, draft agent). Seven rows make one page: the three old subtopics
 * (pressure and winds, cyclones, climate classification) share one idea, that heating sets pressure,
 * pressure drives wind, and wind and heat together set the climate type. Every key checked; none
 * disputed, no row flawed as printed.
 *
 * PRIVATE rows: the dump shows PUBLIC rows only. Every old subtopic of this chapter (Atmospheric
 * Pressure and Winds; Cyclones, Fronts and Local Winds; Climate Classification and Zones; and any
 * atmosphere, temperature, humidity or rainfall subtopic) files onto the one page below.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  climate: "Air Pressure, Monsoon and Koeppen Climates",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Geography",
  chapter: "Climatology, Atmosphere and Weather",
  order: [T.climate],
  byPrefix: {
    [T.climate]: [
      "d1a4eeda", "252fc476",
      "69cbe158", "1ac7660d",
      "ee2b6966",
      "42c57142", "85961443",
    ],
  },
  expected: {
    [T.climate]: 7,
  },
  total: 7,
};

export default plan;
