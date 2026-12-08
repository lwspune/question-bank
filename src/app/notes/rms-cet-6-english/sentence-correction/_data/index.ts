import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_SC_BLANKS_NOTE } from "./blanks";

export { RMS6_CORRECTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-english/sentence-correction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-sc-` here and `rms6sc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/sentence-correction.ts). Order matches `subtopicOrder`.
 */
export const RMS6_CORRECTION_NOTES: Record<string, SubtopicNote> = {
  "rms6-sc-blanks": RMS6_SC_BLANKS_NOTE,
};

export const RMS6_CORRECTION_SLUGS = Object.keys(RMS6_CORRECTION_NOTES);
