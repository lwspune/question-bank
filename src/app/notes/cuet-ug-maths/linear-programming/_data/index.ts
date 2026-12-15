import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_LP_REGIONS_NOTE } from "./regions";

export { CUET_MA_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/linear-programming/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-lp-` here and `cuetmlp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/linear-programming.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_LP_NOTES: Record<string, SubtopicNote> = {
  "cuetm-lp-regions": CUET_MA_LP_REGIONS_NOTE,
};

export const CUET_MA_LP_SLUGS = Object.keys(CUET_MA_LP_NOTES);
