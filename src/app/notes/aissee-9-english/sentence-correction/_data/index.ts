import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_SC_WORDS_NOTE } from "./words";
import { AIS9_SC_ERRORS_NOTE } from "./errors";

export { AIS9_SENTENCE_CORRECTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-english/sentence-correction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-sc-` here and `ais9sc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/sentence-correction.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SENTENCE_CORRECTION_NOTES: Record<string, SubtopicNote> = {
  "ais9-sc-words": AIS9_SC_WORDS_NOTE,
  "ais9-sc-errors": AIS9_SC_ERRORS_NOTE,
};

export const AIS9_SENTENCE_CORRECTION_SLUGS = Object.keys(AIS9_SENTENCE_CORRECTION_NOTES);
