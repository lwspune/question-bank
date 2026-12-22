import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_BA_CELL_NOTE } from "./cell";
import { CET_BI_BA_CARBOHYDRATES_NOTE } from "./carbohydrates";
import { CET_BI_BA_LIPIDS_NOTE } from "./lipids";
import { CET_BI_BA_PROTEINS_NOTE } from "./proteins";
import { CET_BI_BA_NUCLEIC_NOTE } from "./nucleic";
import { CET_BI_BA_ENZYMES_NOTE } from "./enzymes";
import { CET_BI_BA_CLASSES_NOTE } from "./classes";

export { CET_BI_BA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/biomolecules/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-ba-` here and `cetbba-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_BA_NOTES: Record<string, SubtopicNote> = {
  "cetb-ba-cell": CET_BI_BA_CELL_NOTE,
  "cetb-ba-carbohydrates": CET_BI_BA_CARBOHYDRATES_NOTE,
  "cetb-ba-lipids": CET_BI_BA_LIPIDS_NOTE,
  "cetb-ba-proteins": CET_BI_BA_PROTEINS_NOTE,
  "cetb-ba-nucleic": CET_BI_BA_NUCLEIC_NOTE,
  "cetb-ba-enzymes": CET_BI_BA_ENZYMES_NOTE,
  "cetb-ba-classes": CET_BI_BA_CLASSES_NOTE,
};

export const CET_BI_BA_SLUGS = Object.keys(CET_BI_BA_NOTES);
