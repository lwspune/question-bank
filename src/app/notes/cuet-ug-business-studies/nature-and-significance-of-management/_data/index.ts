import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_NM_MEANING_NOTE } from "./meaning";
import { CUET_BS_NM_LEVELS_NOTE } from "./levels";

export { CUET_BS_NM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/nature-and-significance-of-management/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-nm-` here and `cuetsnm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/nature-and-significance-of-management.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_NM_NOTES: Record<string, SubtopicNote> = {
  "cuets-nm-meaning": CUET_BS_NM_MEANING_NOTE,
  "cuets-nm-levels": CUET_BS_NM_LEVELS_NOTE,
};

export const CUET_BS_NM_SLUGS = Object.keys(CUET_BS_NM_NOTES);
