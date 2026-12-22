import type { SubtopicNote } from "@/app/notes/_types";
import { MP_CH_BM_CARBOHYDRATES_NOTE } from "./carbohydrates";
import { MP_CH_BM_PROTEINS_NOTE } from "./proteins";
import { MP_CH_BM_ENZYMES_NOTE } from "./enzymes";
import { MP_CH_BM_VITAMINS_NOTE } from "./vitamins";
import { MP_CH_BM_NUCLEIC_NOTE } from "./nucleic";
import { MP_CH_BM_HORMONES_NOTE } from "./hormones";

export { MP_CH_BM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-chemistry/biomolecules/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpc-bm-` here and `mpcbm-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_CH_BM_NOTES: Record<string, SubtopicNote> = {
  "mpc-bm-carbohydrates": MP_CH_BM_CARBOHYDRATES_NOTE,
  "mpc-bm-proteins": MP_CH_BM_PROTEINS_NOTE,
  "mpc-bm-enzymes": MP_CH_BM_ENZYMES_NOTE,
  "mpc-bm-vitamins": MP_CH_BM_VITAMINS_NOTE,
  "mpc-bm-nucleic": MP_CH_BM_NUCLEIC_NOTE,
  "mpc-bm-hormones": MP_CH_BM_HORMONES_NOTE,
};

export const MP_CH_BM_SLUGS = Object.keys(MP_CH_BM_NOTES);
