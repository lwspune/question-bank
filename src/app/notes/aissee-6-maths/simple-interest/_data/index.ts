import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_IT_INTEREST_NOTE } from "./interest";

export { AIS6_INTEREST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/simple-interest/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-it-` here and `ais6it-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/simple-interest.ts). Order matches `subtopicOrder`.
 */
export const AIS6_INTEREST_NOTES: Record<string, SubtopicNote> = {
  "ais6-it-interest": AIS6_IT_INTEREST_NOTE,
};

export const AIS6_INTEREST_SLUGS = Object.keys(AIS6_INTEREST_NOTES);
