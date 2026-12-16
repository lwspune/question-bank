import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_VO_WORDS_NOTE } from "./words";
import { AIS9_VO_IDIOMS_NOTE } from "./idioms";
import { AIS9_VO_SPELLING_NOTE } from "./spelling";

export { AIS9_VOCABULARY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-english/vocabulary/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-vo-` here and `ais9vo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/vocabulary.ts). Order matches `subtopicOrder`.
 */
export const AIS9_VOCABULARY_NOTES: Record<string, SubtopicNote> = {
  "ais9-vo-words": AIS9_VO_WORDS_NOTE,
  "ais9-vo-idioms": AIS9_VO_IDIOMS_NOTE,
  "ais9-vo-spelling": AIS9_VO_SPELLING_NOTE,
};

export const AIS9_VOCABULARY_SLUGS = Object.keys(AIS9_VOCABULARY_NOTES);
