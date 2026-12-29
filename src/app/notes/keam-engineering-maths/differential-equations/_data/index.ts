import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_DE_ORDER_NOTE } from "./order";
import { KEM_DE_SEPARABLE_NOTE } from "./separable";
import { KEM_DE_LINEAR_NOTE } from "./linear";

export { KEM_DE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/differential-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-de-` here and `kemde-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_DE_NOTES: Record<string, SubtopicNote> = {
  "kem-de-order": KEM_DE_ORDER_NOTE,
  "kem-de-separable": KEM_DE_SEPARABLE_NOTE,
  "kem-de-linear": KEM_DE_LINEAR_NOTE,
};

export const KEM_DE_SLUGS = Object.keys(KEM_DE_NOTES);
