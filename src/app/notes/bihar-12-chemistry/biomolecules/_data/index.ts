import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_BM_CARBOHYDRATES_NOTE } from "./carbohydrates";
import { BH_CH_BM_PROTEINS_NOTE } from "./proteins";
import { BH_CH_BM_ENZYMES_NOTE } from "./enzymes";
import { BH_CH_BM_VITAMINS_NOTE } from "./vitamins";
import { BH_CH_BM_NUCLEIC_NOTE } from "./nucleic";
import { BH_CH_BM_HORMONES_NOTE } from "./hormones";

export { BH_CH_BM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/biomolecules/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-bm-` here and `bhcbm-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_BM_NOTES: Record<string, SubtopicNote> = {
  "bhc-bm-carbohydrates": BH_CH_BM_CARBOHYDRATES_NOTE,
  "bhc-bm-proteins": BH_CH_BM_PROTEINS_NOTE,
  "bhc-bm-enzymes": BH_CH_BM_ENZYMES_NOTE,
  "bhc-bm-vitamins": BH_CH_BM_VITAMINS_NOTE,
  "bhc-bm-nucleic": BH_CH_BM_NUCLEIC_NOTE,
  "bhc-bm-hormones": BH_CH_BM_HORMONES_NOTE,
};

export const BH_CH_BM_SLUGS = Object.keys(BH_CH_BM_NOTES);
