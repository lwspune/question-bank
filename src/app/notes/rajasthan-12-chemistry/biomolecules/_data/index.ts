import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_BM_CARBOHYDRATES_NOTE } from "./carbohydrates";
import { RJ_CH_BM_PROTEINS_NOTE } from "./proteins";
import { RJ_CH_BM_ENZYMES_NOTE } from "./enzymes";
import { RJ_CH_BM_VITAMINS_NOTE } from "./vitamins";
import { RJ_CH_BM_NUCLEIC_NOTE } from "./nucleic";

export { RJ_CH_BM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/biomolecules/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-bm-` here and `rjcbm-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_BM_NOTES: Record<string, SubtopicNote> = {
  "rjc-bm-carbohydrates": RJ_CH_BM_CARBOHYDRATES_NOTE,
  "rjc-bm-proteins": RJ_CH_BM_PROTEINS_NOTE,
  "rjc-bm-enzymes": RJ_CH_BM_ENZYMES_NOTE,
  "rjc-bm-vitamins": RJ_CH_BM_VITAMINS_NOTE,
  "rjc-bm-nucleic": RJ_CH_BM_NUCLEIC_NOTE,
};

export const RJ_CH_BM_SLUGS = Object.keys(RJ_CH_BM_NOTES);
