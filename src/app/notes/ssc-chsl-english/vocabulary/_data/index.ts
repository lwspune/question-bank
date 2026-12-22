import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_EVO_SYNONYMS_NOTE } from "./synonyms";
import { CHSL_EVO_ANTONYMS_NOTE } from "./antonyms";
import { CHSL_EVO_MEANING_NOTE } from "./meaning";
import { CHSL_EVO_ONEWORD_NOTE } from "./oneword";
import { CHSL_EVO_SPELLING_NOTE } from "./spelling";

export { CHSL_VOCABULARY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-english/vocabulary/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-evo-` here and `chslevo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/vocabulary.ts). Order matches `subtopicOrder`.
 */
export const CHSL_VOCABULARY_NOTES: Record<string, SubtopicNote> = {
  "chsl-evo-synonyms": CHSL_EVO_SYNONYMS_NOTE,
  "chsl-evo-antonyms": CHSL_EVO_ANTONYMS_NOTE,
  "chsl-evo-meaning": CHSL_EVO_MEANING_NOTE,
  "chsl-evo-oneword": CHSL_EVO_ONEWORD_NOTE,
  "chsl-evo-spelling": CHSL_EVO_SPELLING_NOTE,
};

export const CHSL_VOCABULARY_SLUGS = Object.keys(CHSL_VOCABULARY_NOTES);
