import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_CH_BM_CARBOHYDRATES_NOTE } from "./carbohydrates";
import { CUET_CH_BM_PROTEINS_NOTE } from "./proteins";
import { CUET_CH_BM_ENZYMES_NOTE } from "./enzymes";

export { CUET_CH_BM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-chemistry/biomolecules/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetc-bm-` here and `cuetcbm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/chemistry/biomolecules.ts). Order matches `subtopicOrder`.
 */
export const CUET_CH_BM_NOTES: Record<string, SubtopicNote> = {
  "cuetc-bm-carbohydrates": CUET_CH_BM_CARBOHYDRATES_NOTE,
  "cuetc-bm-proteins": CUET_CH_BM_PROTEINS_NOTE,
  "cuetc-bm-enzymes": CUET_CH_BM_ENZYMES_NOTE,
};

export const CUET_CH_BM_SLUGS = Object.keys(CUET_CH_BM_NOTES);
