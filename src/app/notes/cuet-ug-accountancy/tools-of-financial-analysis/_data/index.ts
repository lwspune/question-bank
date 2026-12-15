import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_TF_ANALYSIS_NOTE } from "./analysis";

export { CUET_AC_TF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/tools-of-financial-analysis/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-tf-` here and `cuetatf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/tools-of-financial-analysis.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_TF_NOTES: Record<string, SubtopicNote> = {
  "cueta-tf-analysis": CUET_AC_TF_ANALYSIS_NOTE,
};

export const CUET_AC_TF_SLUGS = Object.keys(CUET_AC_TF_NOTES);
