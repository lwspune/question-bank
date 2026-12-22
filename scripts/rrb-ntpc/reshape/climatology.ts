/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Geography "Climatology, Atmosphere and Weather" (11 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 11 rows (2026-12-22, notes wave). The ingest left six subtopics, four of them with one or
 * two rows. Cut here into two pages in teaching order: the air itself (its gases, how temperature
 * falls with height, pressure belts, the planetary winds, the Coriolis force and cyclones), then
 * climate as the long average of that weather (weather against climate, the heat zones, the Koppen
 * types and El Nino). Both pages sit under the usual 8 rows; the chapter is too small for more, and
 * one page would carry five concepts. No row is flawed and no key is disputed. The dump holds 11
 * rows, the manifest's count; no PRIVATE row is known for this chapter.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  atmosphere: "Atmosphere, Pressure and Winds",
  zones: "Climate Classification and Zones",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Geography",
  chapter: "Climatology, Atmosphere and Weather",
  order: [T.atmosphere, T.zones],
  byPrefix: {
    [T.atmosphere]: ["7e9a7924", "62d1fe8b", "afd31ab6", "ceb96f61", "a13cf440"],
    [T.zones]: ["8c046da7", "c308e717", "f53732e2", "1b447c9e", "b30fc6b0", "28fa663c"],
  },
  expected: {
    [T.atmosphere]: 5,
    [T.zones]: 6,
  },
  total: 11,
};

export default plan;
