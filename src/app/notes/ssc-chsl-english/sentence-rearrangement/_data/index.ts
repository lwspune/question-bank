import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_ESR_PARAGRAPH_NOTE } from "./paragraph";

export { CHSL_SENTENCE_REARRANGEMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-english/sentence-rearrangement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-esr-` here and `chslesr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/sentence-rearrangement.ts). Order matches `subtopicOrder`.
 */
export const CHSL_SENTENCE_REARRANGEMENT_NOTES: Record<string, SubtopicNote> = {
  "chsl-esr-paragraph": CHSL_ESR_PARAGRAPH_NOTE,
};

export const CHSL_SENTENCE_REARRANGEMENT_SLUGS = Object.keys(CHSL_SENTENCE_REARRANGEMENT_NOTES);
