import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_MX_PRODUCT_NOTE } from "./product";
import { KEM_MX_TRANSPOSE_NOTE } from "./transpose";
import { KEM_MX_INVERSE_NOTE } from "./inverse";

export { KEM_MX_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/matrices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-mx-` here and `kemmx-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_MX_NOTES: Record<string, SubtopicNote> = {
  "kem-mx-product": KEM_MX_PRODUCT_NOTE,
  "kem-mx-transpose": KEM_MX_TRANSPOSE_NOTE,
  "kem-mx-inverse": KEM_MX_INVERSE_NOTE,
};

export const KEM_MX_SLUGS = Object.keys(KEM_MX_NOTES);
