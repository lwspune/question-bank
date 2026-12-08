import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_VO_MEANINGS_NOTE } from "./meanings";
import { RMS6_VO_SPELLING_NOTE } from "./spelling";

export { RMS6_VOCAB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-english/vocabulary/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-vo-` here and `rms6vo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/vocabulary.ts). Order matches `subtopicOrder`.
 */
export const RMS6_VOCAB_NOTES: Record<string, SubtopicNote> = {
  "rms6-vo-meanings": RMS6_VO_MEANINGS_NOTE,
  "rms6-vo-spelling": RMS6_VO_SPELLING_NOTE,
};

export const RMS6_VOCAB_SLUGS = Object.keys(RMS6_VOCAB_NOTES);
