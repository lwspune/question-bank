import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_GE_RIVERS_NOTE } from "./rivers";
import { AIS6_GE_PLACES_NOTE } from "./places";

export { AIS6_GEOGRAPHY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-gk/geography/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-ge-` here and `ais6ge-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/geography.ts). Order matches `subtopicOrder`.
 */
export const AIS6_GEOGRAPHY_NOTES: Record<string, SubtopicNote> = {
  "ais6-ge-rivers": AIS6_GE_RIVERS_NOTE,
  "ais6-ge-places": AIS6_GE_PLACES_NOTE,
};

export const AIS6_GEOGRAPHY_SLUGS = Object.keys(AIS6_GEOGRAPHY_NOTES);
