import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_EN_PARKS_NOTE } from "./parks";

export { RMS6_ENVIRONMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-gk/environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-en-` here and `rms6en-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/environment.ts). Order matches `subtopicOrder`.
 */
export const RMS6_ENVIRONMENT_NOTES: Record<string, SubtopicNote> = {
  "rms6-en-parks": RMS6_EN_PARKS_NOTE,
};

export const RMS6_ENVIRONMENT_SLUGS = Object.keys(RMS6_ENVIRONMENT_NOTES);
