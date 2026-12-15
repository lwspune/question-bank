import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_CD_CONTINUITY_NOTE } from "./continuity";
import { CUET_MA_CD_DERIVATIVES_NOTE } from "./derivatives";

export { CUET_MA_CD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/continuity-and-differentiability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-cd-` here and `cuetmcd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/continuity-and-differentiability.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_CD_NOTES: Record<string, SubtopicNote> = {
  "cuetm-cd-continuity": CUET_MA_CD_CONTINUITY_NOTE,
  "cuetm-cd-derivatives": CUET_MA_CD_DERIVATIVES_NOTE,
};

export const CUET_MA_CD_SLUGS = Object.keys(CUET_MA_CD_NOTES);
