import type { SubtopicNote } from "@/app/notes/_types";
import { KA_CH_BM_CARBOHYDRATES_NOTE } from "./carbohydrates";
import { KA_CH_BM_PROTEINS_NOTE } from "./proteins";
import { KA_CH_BM_ENZYMES_NOTE } from "./enzymes";
import { KA_CH_BM_VITAMINS_NOTE } from "./vitamins";
import { KA_CH_BM_NUCLEIC_NOTE } from "./nucleic";
import { KA_CH_BM_HORMONES_NOTE } from "./hormones";

export { KA_CH_BM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-chemistry/biomolecules/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kac-bm-` here and `kacbm-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_CH_BM_NOTES: Record<string, SubtopicNote> = {
  "kac-bm-carbohydrates": KA_CH_BM_CARBOHYDRATES_NOTE,
  "kac-bm-proteins": KA_CH_BM_PROTEINS_NOTE,
  "kac-bm-enzymes": KA_CH_BM_ENZYMES_NOTE,
  "kac-bm-vitamins": KA_CH_BM_VITAMINS_NOTE,
  "kac-bm-nucleic": KA_CH_BM_NUCLEIC_NOTE,
  "kac-bm-hormones": KA_CH_BM_HORMONES_NOTE,
};

export const KA_CH_BM_SLUGS = Object.keys(KA_CH_BM_NOTES);
