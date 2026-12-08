import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_SE_NUMBERS_NOTE } from "./numbers";
import { RMS6_SE_LETTERS_NOTE } from "./letters";

export { RMS6_SERIES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/series/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-se-` here and `rms6se-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/series.ts). Order matches `subtopicOrder`.
 */
export const RMS6_SERIES_NOTES: Record<string, SubtopicNote> = {
  "rms6-se-numbers": RMS6_SE_NUMBERS_NOTE,
  "rms6-se-letters": RMS6_SE_LETTERS_NOTE,
};

export const RMS6_SERIES_SLUGS = Object.keys(RMS6_SERIES_NOTES);
