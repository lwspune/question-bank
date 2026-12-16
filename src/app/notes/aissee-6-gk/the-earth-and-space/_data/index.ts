import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_ES_PLANETS_NOTE } from "./planets";

export { AIS6_EARTH_SPACE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-gk/the-earth-and-space/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-es-` here and `ais6es-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/the-earth-and-space.ts). Order matches `subtopicOrder`.
 */
export const AIS6_EARTH_SPACE_NOTES: Record<string, SubtopicNote> = {
  "ais6-es-planets": AIS6_ES_PLANETS_NOTE,
};

export const AIS6_EARTH_SPACE_SLUGS = Object.keys(AIS6_EARTH_SPACE_NOTES);
