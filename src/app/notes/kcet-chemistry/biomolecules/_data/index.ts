import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_BI_CARBS_NOTE } from "./carbs";
import { KCC_BI_PROTEINS_NOTE } from "./proteins";

export { KCC_BI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/biomolecules/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-bi-` here and `kccbi-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_BI_NOTES: Record<string, SubtopicNote> = {
  "kcc-bi-carbs": KCC_BI_CARBS_NOTE,
  "kcc-bi-proteins": KCC_BI_PROTEINS_NOTE,
};

export const KCC_BI_SLUGS = Object.keys(KCC_BI_NOTES);
