import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_ECZ_GRAMMAR_NOTE } from "./grammar";
import { CHSL_ECZ_PARTNERS_NOTE } from "./partners";
import { CHSL_ECZ_MEANING_NOTE } from "./meaning";

export { CHSL_CLOZE_TEST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-english/cloze-test/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ecz-` here and `chslecz-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/cloze-test.ts). Order matches `subtopicOrder`.
 */
export const CHSL_CLOZE_TEST_NOTES: Record<string, SubtopicNote> = {
  "chsl-ecz-grammar": CHSL_ECZ_GRAMMAR_NOTE,
  "chsl-ecz-partners": CHSL_ECZ_PARTNERS_NOTE,
  "chsl-ecz-meaning": CHSL_ECZ_MEANING_NOTE,
};

export const CHSL_CLOZE_TEST_SLUGS = Object.keys(CHSL_CLOZE_TEST_NOTES);
