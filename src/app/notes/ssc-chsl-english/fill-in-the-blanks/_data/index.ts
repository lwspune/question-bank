import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_EFB_SENTENCE_NOTE } from "./sentence";

export { CHSL_FILL_IN_THE_BLANKS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-english/fill-in-the-blanks/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-efb-` here and `chslefb-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/fill-in-the-blanks.ts). Order matches `subtopicOrder`.
 */
export const CHSL_FILL_IN_THE_BLANKS_NOTES: Record<string, SubtopicNote> = {
  "chsl-efb-sentence": CHSL_EFB_SENTENCE_NOTE,
};

export const CHSL_FILL_IN_THE_BLANKS_SLUGS = Object.keys(CHSL_FILL_IN_THE_BLANKS_NOTES);
