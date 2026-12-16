import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_DA_GRAPHS_NOTE } from "./graphs";

export { AIS6_DATA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/data-handling/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-da-` here and `ais6da-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/data-handling.ts). Order matches `subtopicOrder`.
 */
export const AIS6_DATA_NOTES: Record<string, SubtopicNote> = {
  "ais6-da-graphs": AIS6_DA_GRAPHS_NOTE,
};

export const AIS6_DATA_SLUGS = Object.keys(AIS6_DATA_NOTES);
