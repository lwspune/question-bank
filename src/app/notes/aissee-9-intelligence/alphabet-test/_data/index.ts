import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_AL_WORDS_NOTE } from "./words";
import { AIS9_AL_ROWS_NOTE } from "./rows";

export { AIS9_INALPHABET_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/alphabet-test/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-al-` here and `ais9al-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/alphabet-test.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INALPHABET_NOTES: Record<string, SubtopicNote> = {
  "ais9-al-words": AIS9_AL_WORDS_NOTE,
  "ais9-al-rows": AIS9_AL_ROWS_NOTE,
};

export const AIS9_INALPHABET_SLUGS = Object.keys(AIS9_INALPHABET_NOTES);
