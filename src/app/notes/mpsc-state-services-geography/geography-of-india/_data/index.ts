import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_GI_LOCATION_NOTE } from "./location";
import { MPSCS_GI_RELIEF_NOTE } from "./relief";
import { MPSCS_GI_RIVERS_NOTE } from "./rivers";
import { MPSCS_GI_CLIMATE_NOTE } from "./climate";
import { MPSCS_GI_RESOURCES_NOTE } from "./resources";
import { MPSCS_GI_POPULATION_NOTE } from "./population";

export { MPSCS_GEOGRAPHY_OF_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-geography/geography-of-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-gi-` here and `mpscsgi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/geography-of-india.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_GEOGRAPHY_OF_INDIA_NOTES: Record<string, SubtopicNote> = {
  "mpscs-gi-location": MPSCS_GI_LOCATION_NOTE,
  "mpscs-gi-relief": MPSCS_GI_RELIEF_NOTE,
  "mpscs-gi-rivers": MPSCS_GI_RIVERS_NOTE,
  "mpscs-gi-climate": MPSCS_GI_CLIMATE_NOTE,
  "mpscs-gi-resources": MPSCS_GI_RESOURCES_NOTE,
  "mpscs-gi-population": MPSCS_GI_POPULATION_NOTE,
};

export const MPSCS_GEOGRAPHY_OF_INDIA_SLUGS = Object.keys(MPSCS_GEOGRAPHY_OF_INDIA_NOTES);
