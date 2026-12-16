import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_SA_ARRANGE_NOTE } from "./arrange";

export { AIS9_SENTENCE_ARRANGEMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-english/sentence-arrangement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-sa-` here and `ais9sa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/sentence-arrangement.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SENTENCE_ARRANGEMENT_NOTES: Record<string, SubtopicNote> = {
  "ais9-sa-arrange": AIS9_SA_ARRANGE_NOTE,
};

export const AIS9_SENTENCE_ARRANGEMENT_SLUGS = Object.keys(AIS9_SENTENCE_ARRANGEMENT_NOTES);
