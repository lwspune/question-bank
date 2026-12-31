import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_VA_PRODUCTS_NOTE } from "./products";

export { BITM_VA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/vector-algebra/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-va-` here, `bitmva-` on concepts.
 */
export const BITM_VA_NOTES: Record<string, SubtopicNote> = {
  "bitm-va-products": BITM_VA_PRODUCTS_NOTE,
};

export const BITM_VA_SLUGS = Object.keys(BITM_VA_NOTES);
