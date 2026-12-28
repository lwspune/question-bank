import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_LP_REGION_NOTE } from "./region";
import { KEM_LP_OPTIMUM_NOTE } from "./optimum";

export { KEM_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/linear-programming/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-lp-` here and `kemlp-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_LP_NOTES: Record<string, SubtopicNote> = {
  "kem-lp-region": KEM_LP_REGION_NOTE,
  "kem-lp-optimum": KEM_LP_OPTIMUM_NOTE,
};

export const KEM_LP_SLUGS = Object.keys(KEM_LP_NOTES);
