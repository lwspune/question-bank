import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_EC_WORD_NOTE } from "./word";
import { CHSL_EC_BASICS_NOTE } from "./basics";

export { CHSL_ELECTRONICS_AND_COMPUTER_FUNDAMENTALS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-physics/electronics-and-computer-fundamentals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ec-` here and `chslec-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/electronics-and-computer-fundamentals.ts). Order matches `subtopicOrder`.
 */
export const CHSL_ELECTRONICS_AND_COMPUTER_FUNDAMENTALS_NOTES: Record<string, SubtopicNote> = {
  "chsl-ec-word": CHSL_EC_WORD_NOTE,
  "chsl-ec-basics": CHSL_EC_BASICS_NOTE,
};

export const CHSL_ELECTRONICS_AND_COMPUTER_FUNDAMENTALS_SLUGS = Object.keys(CHSL_ELECTRONICS_AND_COMPUTER_FUNDAMENTALS_NOTES);
