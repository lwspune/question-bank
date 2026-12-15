import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_DT_EVALUATING_NOTE } from "./evaluating";
import { CUET_MA_DT_ADJOINT_NOTE } from "./adjoint";

export { CUET_MA_DT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/determinants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-dt-` here and `cuetmdt-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/determinants.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_DT_NOTES: Record<string, SubtopicNote> = {
  "cuetm-dt-evaluating": CUET_MA_DT_EVALUATING_NOTE,
  "cuetm-dt-adjoint": CUET_MA_DT_ADJOINT_NOTE,
};

export const CUET_MA_DT_SLUGS = Object.keys(CUET_MA_DT_NOTES);
