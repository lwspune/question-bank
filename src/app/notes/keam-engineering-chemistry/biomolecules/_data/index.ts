import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_BI_CARBOHYDRATES_NOTE } from "./carbohydrates";
import { KEC_BI_PROTEINS_NOTE } from "./proteins";
import { KEC_BI_NUCLEIC_NOTE } from "./nucleic";

export { KEC_BI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/biomolecules/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-bi-` here and `kecbi-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_BI_NOTES: Record<string, SubtopicNote> = {
  "kec-bi-carbohydrates": KEC_BI_CARBOHYDRATES_NOTE,
  "kec-bi-proteins": KEC_BI_PROTEINS_NOTE,
  "kec-bi-nucleic": KEC_BI_NUCLEIC_NOTE,
};

export const KEC_BI_SLUGS = Object.keys(KEC_BI_NOTES);
