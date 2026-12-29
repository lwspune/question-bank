import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_SS_TERMS_NOTE } from "./terms";
import { KEM_SS_PRODUCTS_NOTE } from "./products";
import { KEM_SS_SUMS_NOTE } from "./sums";
import { KEM_SS_MEANS_NOTE } from "./means";

export { KEM_SS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/sequences-and-series/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-ss-` here and `kemss-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_SS_NOTES: Record<string, SubtopicNote> = {
  "kem-ss-terms": KEM_SS_TERMS_NOTE,
  "kem-ss-products": KEM_SS_PRODUCTS_NOTE,
  "kem-ss-sums": KEM_SS_SUMS_NOTE,
  "kem-ss-means": KEM_SS_MEANS_NOTE,
};

export const KEM_SS_SLUGS = Object.keys(KEM_SS_NOTES);
