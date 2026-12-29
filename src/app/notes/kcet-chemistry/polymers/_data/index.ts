import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_PO_ALL_NOTE } from "./all";

export { KCC_PO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/polymers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-po-` here and `kccpo-` on concept slugs.
 *
 * 1 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_PO_NOTES: Record<string, SubtopicNote> = {
  "kcc-po-all": KCC_PO_ALL_NOTE,
};

export const KCC_PO_SLUGS = Object.keys(KCC_PO_NOTES);
