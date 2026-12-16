import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_PC_PROBLEMS_NOTE } from "./problems";

export { AIS9_MCPERCENTAGE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/percentage/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-pc-` here and `ais9pc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/percentage.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MCPERCENTAGE_NOTES: Record<string, SubtopicNote> = {
  "ais9-pc-problems": AIS9_PC_PROBLEMS_NOTE,
};

export const AIS9_MCPERCENTAGE_SLUGS = Object.keys(AIS9_MCPERCENTAGE_NOTES);
