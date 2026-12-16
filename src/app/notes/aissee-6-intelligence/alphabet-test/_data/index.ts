import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_AT_LETTERS_NOTE } from "./letters";

export { AIS6_ALPHABET_TEST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-intelligence/alphabet-test/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-at-` here and `ais6at-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/alphabet-test.ts). Order matches `subtopicOrder`.
 */
export const AIS6_ALPHABET_TEST_NOTES: Record<string, SubtopicNote> = {
  "ais6-at-letters": AIS6_AT_LETTERS_NOTE,
};

export const AIS6_ALPHABET_TEST_SLUGS = Object.keys(AIS6_ALPHABET_TEST_NOTES);
