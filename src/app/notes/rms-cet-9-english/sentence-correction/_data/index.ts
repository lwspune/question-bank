import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_SC_SENTENCES_NOTE } from "./sentences";

export { RMS9_CORRECTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-english/sentence-correction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-sc-` here and `rms9sc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/sentence-correction.ts). Order matches `subtopicOrder`.
 */
export const RMS9_CORRECTION_NOTES: Record<string, SubtopicNote> = {
  "rms9-sc-sentences": RMS9_SC_SENTENCES_NOTE,
};

export const RMS9_CORRECTION_SLUGS = Object.keys(RMS9_CORRECTION_NOTES);
