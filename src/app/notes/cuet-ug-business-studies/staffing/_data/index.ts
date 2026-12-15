import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_ST_PROCESS_NOTE } from "./process";
import { CUET_BS_ST_SELECTION_NOTE } from "./selection";

export { CUET_BS_ST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/staffing/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-st-` here and `cuetsst-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/staffing.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_ST_NOTES: Record<string, SubtopicNote> = {
  "cuets-st-process": CUET_BS_ST_PROCESS_NOTE,
  "cuets-st-selection": CUET_BS_ST_SELECTION_NOTE,
};

export const CUET_BS_ST_SLUGS = Object.keys(CUET_BS_ST_NOTES);
