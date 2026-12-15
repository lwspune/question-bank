import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_RF_RELATIONS_NOTE } from "./relations";
import { CUET_MA_RF_FUNCTIONS_NOTE } from "./functions";

export { CUET_MA_RF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/relations-and-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-rf-` here and `cuetmrf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/relations-and-functions.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_RF_NOTES: Record<string, SubtopicNote> = {
  "cuetm-rf-relations": CUET_MA_RF_RELATIONS_NOTE,
  "cuetm-rf-functions": CUET_MA_RF_FUNCTIONS_NOTE,
};

export const CUET_MA_RF_SLUGS = Object.keys(CUET_MA_RF_NOTES);
