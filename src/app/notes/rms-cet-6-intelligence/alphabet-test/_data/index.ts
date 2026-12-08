import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_AT_DICTIONARY_NOTE } from "./dictionary";
import { RMS6_AT_LETTERS_NOTE } from "./letters";

export { RMS6_ALPHABET_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/alphabet-test/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-at-` here and `rms6at-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/alphabet-test.ts). Order matches `subtopicOrder`.
 */
export const RMS6_ALPHABET_NOTES: Record<string, SubtopicNote> = {
  "rms6-at-dictionary": RMS6_AT_DICTIONARY_NOTE,
  "rms6-at-letters": RMS6_AT_LETTERS_NOTE,
};

export const RMS6_ALPHABET_SLUGS = Object.keys(RMS6_ALPHABET_NOTES);
