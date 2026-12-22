import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_ESE_AGREEMENT_NOTE } from "./agreement";
import { CHSL_ESE_VERBS_NOTE } from "./verbs";
import { CHSL_ESE_ARTICLES_NOTE } from "./articles";
import { CHSL_ESE_WORDS_NOTE } from "./words";
import { CHSL_ESE_PREPOSITIONS_NOTE } from "./prepositions";
import { CHSL_ESE_STRUCTURE_NOTE } from "./structure";

export { CHSL_SPOTTING_ERRORS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-english/spotting-errors/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ese-` here and `chslese-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/spotting-errors.ts). Order matches `subtopicOrder`.
 */
export const CHSL_SPOTTING_ERRORS_NOTES: Record<string, SubtopicNote> = {
  "chsl-ese-agreement": CHSL_ESE_AGREEMENT_NOTE,
  "chsl-ese-verbs": CHSL_ESE_VERBS_NOTE,
  "chsl-ese-articles": CHSL_ESE_ARTICLES_NOTE,
  "chsl-ese-words": CHSL_ESE_WORDS_NOTE,
  "chsl-ese-prepositions": CHSL_ESE_PREPOSITIONS_NOTE,
  "chsl-ese-structure": CHSL_ESE_STRUCTURE_NOTE,
};

export const CHSL_SPOTTING_ERRORS_SLUGS = Object.keys(CHSL_SPOTTING_ERRORS_NOTES);
