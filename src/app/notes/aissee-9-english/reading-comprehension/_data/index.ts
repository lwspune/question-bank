import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_RC_FACTS_NOTE } from "./facts";
import { AIS9_RC_WORDS_NOTE } from "./words";
import { AIS9_RC_IDEAS_NOTE } from "./ideas";

export { AIS9_READING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-english/reading-comprehension/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-rc-` here and `ais9rc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/reading-comprehension.ts). Order matches `subtopicOrder`.
 */
export const AIS9_READING_NOTES: Record<string, SubtopicNote> = {
  "ais9-rc-facts": AIS9_RC_FACTS_NOTE,
  "ais9-rc-words": AIS9_RC_WORDS_NOTE,
  "ais9-rc-ideas": AIS9_RC_IDEAS_NOTE,
};

export const AIS9_READING_SLUGS = Object.keys(AIS9_READING_NOTES);
