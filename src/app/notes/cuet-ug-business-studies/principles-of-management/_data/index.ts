import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_PM_FAYOL_NOTE } from "./fayol";
import { CUET_BS_PM_TAYLOR_NOTE } from "./taylor";

export { CUET_BS_PM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/principles-of-management/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-pm-` here and `cuetspm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/principles-of-management.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_PM_NOTES: Record<string, SubtopicNote> = {
  "cuets-pm-fayol": CUET_BS_PM_FAYOL_NOTE,
  "cuets-pm-taylor": CUET_BS_PM_TAYLOR_NOTE,
};

export const CUET_BS_PM_SLUGS = Object.keys(CUET_BS_PM_NOTES);
