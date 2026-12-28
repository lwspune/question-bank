import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_TI_MEASURE_NOTE } from "./measure";
import { KEM_TI_ANGLES_NOTE } from "./angles";
import { KEM_TI_PYTHAGORAS_NOTE } from "./pythagoras";
import { KEM_TI_COMPOUND_NOTE } from "./compound";
import { KEM_TI_MULTIPLE_NOTE } from "./multiple";
import { KEM_TI_PRODUCTS_NOTE } from "./products";

export { KEM_TI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/trigonometric-identities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-ti-` here and `kemti-` on concept slugs.
 *
 * 6 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_TI_NOTES: Record<string, SubtopicNote> = {
  "kem-ti-measure": KEM_TI_MEASURE_NOTE,
  "kem-ti-angles": KEM_TI_ANGLES_NOTE,
  "kem-ti-pythagoras": KEM_TI_PYTHAGORAS_NOTE,
  "kem-ti-compound": KEM_TI_COMPOUND_NOTE,
  "kem-ti-multiple": KEM_TI_MULTIPLE_NOTE,
  "kem-ti-products": KEM_TI_PRODUCTS_NOTE,
};

export const KEM_TI_SLUGS = Object.keys(KEM_TI_NOTES);
