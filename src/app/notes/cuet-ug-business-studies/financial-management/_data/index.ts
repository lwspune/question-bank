import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_FM_DECISIONS_NOTE } from "./decisions";
import { CUET_BS_FM_STRUCTURE_NOTE } from "./structure";

export { CUET_BS_FM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/financial-management/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-fm-` here and `cuetsfm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/financial-management.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_FM_NOTES: Record<string, SubtopicNote> = {
  "cuets-fm-decisions": CUET_BS_FM_DECISIONS_NOTE,
  "cuets-fm-structure": CUET_BS_FM_STRUCTURE_NOTE,
};

export const CUET_BS_FM_SLUGS = Object.keys(CUET_BS_FM_NOTES);
