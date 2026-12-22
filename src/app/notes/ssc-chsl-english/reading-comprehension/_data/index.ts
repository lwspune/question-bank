import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_ERC_FACTS_NOTE } from "./facts";
import { CHSL_ERC_WORDS_NOTE } from "./words";
import { CHSL_ERC_IDEAS_NOTE } from "./ideas";
import { CHSL_ERC_GRAMMAR_NOTE } from "./grammar";

export { CHSL_READING_COMPREHENSION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-english/reading-comprehension/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-erc-` here and `chslerc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/reading-comprehension.ts). Order matches `subtopicOrder`.
 */
export const CHSL_READING_COMPREHENSION_NOTES: Record<string, SubtopicNote> = {
  "chsl-erc-facts": CHSL_ERC_FACTS_NOTE,
  "chsl-erc-words": CHSL_ERC_WORDS_NOTE,
  "chsl-erc-ideas": CHSL_ERC_IDEAS_NOTE,
  "chsl-erc-grammar": CHSL_ERC_GRAMMAR_NOTE,
};

export const CHSL_READING_COMPREHENSION_SLUGS = Object.keys(CHSL_READING_COMPREHENSION_NOTES);
