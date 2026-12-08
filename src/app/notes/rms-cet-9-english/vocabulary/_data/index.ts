import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_VO_WORDS_NOTE } from "./words";
import { RMS9_VO_ONEWORD_NOTE } from "./oneword";
import { RMS9_VO_IDIOMS_NOTE } from "./idioms";

export { RMS9_VOCABULARY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-english/vocabulary/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-vo-` here and `rms9vo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/english-vocabulary.ts). Order matches `subtopicOrder`.
 */
export const RMS9_VOCABULARY_NOTES: Record<string, SubtopicNote> = {
  "rms9-vo-words": RMS9_VO_WORDS_NOTE,
  "rms9-vo-oneword": RMS9_VO_ONEWORD_NOTE,
  "rms9-vo-idioms": RMS9_VO_IDIOMS_NOTE,
};

export const RMS9_VOCABULARY_SLUGS = Object.keys(RMS9_VOCABULARY_NOTES);
