import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_VO_OPPOSITES_NOTE } from "./opposites";
import { AIS6_VO_PHRASES_NOTE } from "./phrases";
import { AIS6_VO_SPELLING_NOTE } from "./spelling";

export { AIS6_VOCABULARY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-english/vocabulary/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-vo-` here and `ais6vo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/vocabulary.ts). Order matches `subtopicOrder`.
 */
export const AIS6_VOCABULARY_NOTES: Record<string, SubtopicNote> = {
  "ais6-vo-opposites": AIS6_VO_OPPOSITES_NOTE,
  "ais6-vo-phrases": AIS6_VO_PHRASES_NOTE,
  "ais6-vo-spelling": AIS6_VO_SPELLING_NOTE,
};

export const AIS6_VOCABULARY_SLUGS = Object.keys(AIS6_VOCABULARY_NOTES);
