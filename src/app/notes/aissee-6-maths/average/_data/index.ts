import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_AV_TOTAL_NOTE } from "./total";

export { AIS6_AVERAGE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/average/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-av-` here and `ais6av-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/average.ts). Order matches `subtopicOrder`.
 */
export const AIS6_AVERAGE_NOTES: Record<string, SubtopicNote> = {
  "ais6-av-total": AIS6_AV_TOTAL_NOTE,
};

export const AIS6_AVERAGE_SLUGS = Object.keys(AIS6_AVERAGE_NOTES);
