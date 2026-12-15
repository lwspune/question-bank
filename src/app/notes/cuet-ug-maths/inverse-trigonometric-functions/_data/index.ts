import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_IT_PROPERTIES_NOTE } from "./properties";

export { CUET_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/inverse-trigonometric-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-it-` here and `cuetmit-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/inverse-trigonometric-functions.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "cuetm-it-properties": CUET_MA_IT_PROPERTIES_NOTE,
};

export const CUET_MA_IT_SLUGS = Object.keys(CUET_MA_IT_NOTES);
