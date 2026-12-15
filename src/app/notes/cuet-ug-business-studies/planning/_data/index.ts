import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_PL_PROCESS_NOTE } from "./process";
import { CUET_BS_PL_PLANS_NOTE } from "./plans";

export { CUET_BS_PL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/planning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-pl-` here and `cuetspl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/planning.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_PL_NOTES: Record<string, SubtopicNote> = {
  "cuets-pl-process": CUET_BS_PL_PROCESS_NOTE,
  "cuets-pl-plans": CUET_BS_PL_PLANS_NOTE,
};

export const CUET_BS_PL_SLUGS = Object.keys(CUET_BS_PL_NOTES);
