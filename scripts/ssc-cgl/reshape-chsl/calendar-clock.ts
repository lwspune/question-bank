/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Calendar and Clock" (13 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 13 stems and solutions (2026-12-22) and checked every key against a real calendar. Eleven
 * come from the 2024 shifts and two from the 2025 shifts; all 13 are calendar questions and none asks
 * about a clock. Ten give a weekday for a date in one year and ask for a date in a later year; three ask
 * about odd days over whole years (an ordinary year, one leap year, four years). Every row uses one
 * method (odd days: years plus leap days, then the extra days), so the chapter stays one page under the
 * ingest's own subtopic, "Calendar". PRIVATE rows: the CHSL transcripts file exactly 13 rows here, all
 * PUBLIC. No row is flawed, none carries a Note, no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  calendar: "Calendar",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Calendar and Clock",
  subject: "Reasoning",
  order: [T.calendar],
  byPrefix: {
    [T.calendar]: [
      "1394444b", "29d1ed89", "a7763940",
      "805b9ce6", "1c7aacae", "2295398e", "36013b23",
      "394e287e", "b26e38bf", "b962189f", "ce144002", "e7b7271b", "feb93a5c",
    ],
  },
  expected: { [T.calendar]: 13 },
  total: 13,
};

export default plan;
