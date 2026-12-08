import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_CD_LETTERS_NOTE } from "./letters";
import { RMS6_CD_NUMBERS_NOTE } from "./numbers";
import { RMS6_CD_WORDS_NOTE } from "./words";

export { RMS6_CODING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/coding-decoding/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-cd-` here and `rms6cd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/coding-decoding.ts). Order matches `subtopicOrder`.
 */
export const RMS6_CODING_NOTES: Record<string, SubtopicNote> = {
  "rms6-cd-letters": RMS6_CD_LETTERS_NOTE,
  "rms6-cd-numbers": RMS6_CD_NUMBERS_NOTE,
  "rms6-cd-words": RMS6_CD_WORDS_NOTE,
};

export const RMS6_CODING_SLUGS = Object.keys(RMS6_CODING_NOTES);
