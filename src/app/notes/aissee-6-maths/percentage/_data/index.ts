import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_PC_OF_NOTE } from "./of";
import { AIS6_PC_PERCENT_NOTE } from "./percent";

export { AIS6_PERCENTAGE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/percentage/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-pc-` here and `ais6pc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/percentage.ts). Order matches `subtopicOrder`.
 */
export const AIS6_PERCENTAGE_NOTES: Record<string, SubtopicNote> = {
  "ais6-pc-of": AIS6_PC_OF_NOTE,
  "ais6-pc-percent": AIS6_PC_PERCENT_NOTE,
};

export const AIS6_PERCENTAGE_SLUGS = Object.keys(AIS6_PERCENTAGE_NOTES);
