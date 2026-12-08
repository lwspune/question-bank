import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_ES_EARTH_NOTE } from "./earth";

export { RMS6_EARTHSPACE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-gk/the-earth-and-space/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-es-` here and `rms6es-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/the-earth-and-space.ts). Order matches `subtopicOrder`.
 */
export const RMS6_EARTHSPACE_NOTES: Record<string, SubtopicNote> = {
  "rms6-es-earth": RMS6_ES_EARTH_NOTE,
};

export const RMS6_EARTHSPACE_SLUGS = Object.keys(RMS6_EARTHSPACE_NOTES);
