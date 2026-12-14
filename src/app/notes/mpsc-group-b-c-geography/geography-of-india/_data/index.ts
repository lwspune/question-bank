import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_GI_LOCATION_NOTE } from "./location";
import { MPSCG_GI_RELIEF_NOTE } from "./relief";
import { MPSCG_GI_RIVERS_NOTE } from "./rivers";
import { MPSCG_GI_CLIMATE_NOTE } from "./climate";
import { MPSCG_GI_SOILS_NOTE } from "./soils";
import { MPSCG_GI_AGRICULTURE_NOTE } from "./agriculture";
import { MPSCG_GI_INDUSTRY_NOTE } from "./industry";
import { MPSCG_GI_POPULATION_NOTE } from "./population";

export { MPSCG_GEOGRAPHY_OF_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-geography/geography-of-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-gi-` here and `mpscggi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/geography-of-india.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_GEOGRAPHY_OF_INDIA_NOTES: Record<string, SubtopicNote> = {
  "mpscg-gi-location": MPSCG_GI_LOCATION_NOTE,
  "mpscg-gi-relief": MPSCG_GI_RELIEF_NOTE,
  "mpscg-gi-rivers": MPSCG_GI_RIVERS_NOTE,
  "mpscg-gi-climate": MPSCG_GI_CLIMATE_NOTE,
  "mpscg-gi-soils": MPSCG_GI_SOILS_NOTE,
  "mpscg-gi-agriculture": MPSCG_GI_AGRICULTURE_NOTE,
  "mpscg-gi-industry": MPSCG_GI_INDUSTRY_NOTE,
  "mpscg-gi-population": MPSCG_GI_POPULATION_NOTE,
};

export const MPSCG_GEOGRAPHY_OF_INDIA_SLUGS = Object.keys(MPSCG_GEOGRAPHY_OF_INDIA_NOTES);
