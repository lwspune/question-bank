import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_GE_LAND_NOTE } from "./land";
import { RMS6_GE_STATES_NOTE } from "./states";
import { RMS6_GE_WORLD_NOTE } from "./world";

export { RMS6_GEOGRAPHY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-gk/geography/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-ge-` here and `rms6ge-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/geography.ts). Order matches `subtopicOrder`.
 */
export const RMS6_GEOGRAPHY_NOTES: Record<string, SubtopicNote> = {
  "rms6-ge-land": RMS6_GE_LAND_NOTE,
  "rms6-ge-states": RMS6_GE_STATES_NOTE,
  "rms6-ge-world": RMS6_GE_WORLD_NOTE,
};

export const RMS6_GEOGRAPHY_SLUGS = Object.keys(RMS6_GEOGRAPHY_NOTES);
