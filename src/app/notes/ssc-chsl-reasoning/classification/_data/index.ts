import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RCL_NUMBERS_NOTE } from "./numbers";
import { CHSL_RCL_LETTERS_NOTE } from "./letters";
import { CHSL_RCL_MIXED_NOTE } from "./mixed";
import { CHSL_RCL_WORDS_NOTE } from "./words";

export { CHSL_CLASSIFICATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/classification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rcl-` here and `chslrcl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/classification.ts). Order matches `subtopicOrder`.
 */
export const CHSL_CLASSIFICATION_NOTES: Record<string, SubtopicNote> = {
  "chsl-rcl-numbers": CHSL_RCL_NUMBERS_NOTE,
  "chsl-rcl-letters": CHSL_RCL_LETTERS_NOTE,
  "chsl-rcl-mixed": CHSL_RCL_MIXED_NOTE,
  "chsl-rcl-words": CHSL_RCL_WORDS_NOTE,
};

export const CHSL_CLASSIFICATION_SLUGS = Object.keys(CHSL_CLASSIFICATION_NOTES);
