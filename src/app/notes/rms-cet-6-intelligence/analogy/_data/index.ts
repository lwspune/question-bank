import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_AN_WORDS_NOTE } from "./words";
import { RMS6_AN_NUMBERS_NOTE } from "./numbers";
import { RMS6_AN_LETTERS_NOTE } from "./letters";

export { RMS6_ANALOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/analogy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-an-` here and `rms6an-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/analogy.ts). Order matches `subtopicOrder`.
 */
export const RMS6_ANALOGY_NOTES: Record<string, SubtopicNote> = {
  "rms6-an-words": RMS6_AN_WORDS_NOTE,
  "rms6-an-numbers": RMS6_AN_NUMBERS_NOTE,
  "rms6-an-letters": RMS6_AN_LETTERS_NOTE,
};

export const RMS6_ANALOGY_SLUGS = Object.keys(RMS6_ANALOGY_NOTES);
