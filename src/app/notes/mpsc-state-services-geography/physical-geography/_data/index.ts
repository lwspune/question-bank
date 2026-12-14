import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_PG_EARTH_NOTE } from "./earth";
import { MPSCS_PG_INTERIOR_NOTE } from "./interior";
import { MPSCS_PG_LANDFORMS_NOTE } from "./landforms";
import { MPSCS_PG_ATMOSPHERE_NOTE } from "./atmosphere";
import { MPSCS_PG_WINDS_NOTE } from "./winds";

export { MPSCS_PHYSICAL_GEOGRAPHY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-geography/physical-geography/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-pg-` here and `mpscspg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/physical-geography.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_PHYSICAL_GEOGRAPHY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-pg-earth": MPSCS_PG_EARTH_NOTE,
  "mpscs-pg-interior": MPSCS_PG_INTERIOR_NOTE,
  "mpscs-pg-landforms": MPSCS_PG_LANDFORMS_NOTE,
  "mpscs-pg-atmosphere": MPSCS_PG_ATMOSPHERE_NOTE,
  "mpscs-pg-winds": MPSCS_PG_WINDS_NOTE,
};

export const MPSCS_PHYSICAL_GEOGRAPHY_SLUGS = Object.keys(MPSCS_PHYSICAL_GEOGRAPHY_NOTES);
