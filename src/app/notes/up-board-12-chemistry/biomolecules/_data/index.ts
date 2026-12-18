import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_BM_CARBOHYDRATES_NOTE } from "./carbohydrates";
import { UP_CH_BM_PROTEINS_NOTE } from "./proteins";
import { UP_CH_BM_ENZYMES_NOTE } from "./enzymes";
import { UP_CH_BM_VITAMINS_NOTE } from "./vitamins";
import { UP_CH_BM_NUCLEIC_NOTE } from "./nucleic";
import { UP_CH_BM_HORMONES_NOTE } from "./hormones";

export { UP_CH_BM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/biomolecules/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-bm-` here and `upcbm-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_BM_NOTES: Record<string, SubtopicNote> = {
  "upc-bm-carbohydrates": UP_CH_BM_CARBOHYDRATES_NOTE,
  "upc-bm-proteins": UP_CH_BM_PROTEINS_NOTE,
  "upc-bm-enzymes": UP_CH_BM_ENZYMES_NOTE,
  "upc-bm-vitamins": UP_CH_BM_VITAMINS_NOTE,
  "upc-bm-nucleic": UP_CH_BM_NUCLEIC_NOTE,
  "upc-bm-hormones": UP_CH_BM_HORMONES_NOTE,
};

export const UP_CH_BM_SLUGS = Object.keys(UP_CH_BM_NOTES);
