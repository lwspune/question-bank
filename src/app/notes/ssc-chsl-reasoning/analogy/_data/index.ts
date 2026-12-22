import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RAN_WORDS_NOTE } from "./words";
import { CHSL_RAN_LETTERS_NOTE } from "./letters";
import { CHSL_RAN_REARRANGEMENT_NOTE } from "./rearrangement";
import { CHSL_RAN_NUMBERS_NOTE } from "./numbers";
import { CHSL_RAN_SETS_NOTE } from "./sets";

export { CHSL_ANALOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/analogy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ran-` here and `chslran-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/analogy.ts). Order matches `subtopicOrder`.
 */
export const CHSL_ANALOGY_NOTES: Record<string, SubtopicNote> = {
  "chsl-ran-words": CHSL_RAN_WORDS_NOTE,
  "chsl-ran-letters": CHSL_RAN_LETTERS_NOTE,
  "chsl-ran-rearrangement": CHSL_RAN_REARRANGEMENT_NOTE,
  "chsl-ran-numbers": CHSL_RAN_NUMBERS_NOTE,
  "chsl-ran-sets": CHSL_RAN_SETS_NOTE,
};

export const CHSL_ANALOGY_SLUGS = Object.keys(CHSL_ANALOGY_NOTES);
