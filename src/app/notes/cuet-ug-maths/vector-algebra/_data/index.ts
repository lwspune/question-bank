import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_VA_PRODUCTS_NOTE } from "./products";

export { CUET_MA_VA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/vector-algebra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-va-` here and `cuetmva-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/vector-algebra.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_VA_NOTES: Record<string, SubtopicNote> = {
  "cuetm-va-products": CUET_MA_VA_PRODUCTS_NOTE,
};

export const CUET_MA_VA_SLUGS = Object.keys(CUET_MA_VA_NOTES);
