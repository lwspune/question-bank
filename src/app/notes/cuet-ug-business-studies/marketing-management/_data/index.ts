import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_MM_CONCEPTS_NOTE } from "./concepts";
import { CUET_BS_MM_PRODUCT_NOTE } from "./product";

export { CUET_BS_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/marketing-management/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-mm-` here and `cuetsmm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/marketing-management.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_MM_NOTES: Record<string, SubtopicNote> = {
  "cuets-mm-concepts": CUET_BS_MM_CONCEPTS_NOTE,
  "cuets-mm-product": CUET_BS_MM_PRODUCT_NOTE,
};

export const CUET_BS_MM_SLUGS = Object.keys(CUET_BS_MM_NOTES);
