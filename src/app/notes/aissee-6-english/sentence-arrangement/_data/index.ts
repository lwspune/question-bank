import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_SA_JUMBLED_NOTE } from "./jumbled";

export { AIS6_ARRANGEMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-english/sentence-arrangement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-sa-` here and `ais6sa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/sentence-arrangement.ts). Order matches `subtopicOrder`.
 */
export const AIS6_ARRANGEMENT_NOTES: Record<string, SubtopicNote> = {
  "ais6-sa-jumbled": AIS6_SA_JUMBLED_NOTE,
};

export const AIS6_ARRANGEMENT_SLUGS = Object.keys(AIS6_ARRANGEMENT_NOTES);
