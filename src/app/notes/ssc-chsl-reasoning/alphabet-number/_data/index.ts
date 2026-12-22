import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RAL_ORDER_NOTE } from "./order";
import { CHSL_RAL_WORDS_NOTE } from "./words";
import { CHSL_RAL_MATCHING_NOTE } from "./matching";

export { CHSL_ALPHABET_NUMBER_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/alphabet-number/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ral-` here and `chslral-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/alphabet-number.ts). Order matches `subtopicOrder`.
 */
export const CHSL_ALPHABET_NUMBER_NOTES: Record<string, SubtopicNote> = {
  "chsl-ral-order": CHSL_RAL_ORDER_NOTE,
  "chsl-ral-words": CHSL_RAL_WORDS_NOTE,
  "chsl-ral-matching": CHSL_RAL_MATCHING_NOTE,
};

export const CHSL_ALPHABET_NUMBER_SLUGS = Object.keys(CHSL_ALPHABET_NUMBER_NOTES);
