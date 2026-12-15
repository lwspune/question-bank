import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_HR_SYSTEMS_NOTE } from "./systems";
import { CUET_BI_HR_CYCLE_NOTE } from "./cycle";

export { CUET_BI_HR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/human-reproduction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-hr-` here and `cuetbhr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/human-reproduction.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_HR_NOTES: Record<string, SubtopicNote> = {
  "cuetb-hr-systems": CUET_BI_HR_SYSTEMS_NOTE,
  "cuetb-hr-cycle": CUET_BI_HR_CYCLE_NOTE,
};

export const CUET_BI_HR_SLUGS = Object.keys(CUET_BI_HR_NOTES);
