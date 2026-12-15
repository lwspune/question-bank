import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_DE_SEPARABLE_NOTE } from "./separable";
import { CUET_MA_DE_LINEAR_NOTE } from "./linear";

export { CUET_MA_DE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/differential-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-de-` here and `cuetmde-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/differential-equations.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_DE_NOTES: Record<string, SubtopicNote> = {
  "cuetm-de-separable": CUET_MA_DE_SEPARABLE_NOTE,
  "cuetm-de-linear": CUET_MA_DE_LINEAR_NOTE,
};

export const CUET_MA_DE_SLUGS = Object.keys(CUET_MA_DE_NOTES);
