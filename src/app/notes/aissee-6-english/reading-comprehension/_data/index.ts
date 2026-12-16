import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_RC_FACTS_NOTE } from "./facts";
import { AIS6_RC_WORDS_NOTE } from "./words";

export { AIS6_READING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-english/reading-comprehension/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-rc-` here and `ais6rc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/reading-comprehension.ts). Order matches `subtopicOrder`.
 */
export const AIS6_READING_NOTES: Record<string, SubtopicNote> = {
  "ais6-rc-facts": AIS6_RC_FACTS_NOTE,
  "ais6-rc-words": AIS6_RC_WORDS_NOTE,
};

export const AIS6_READING_SLUGS = Object.keys(AIS6_READING_NOTES);
