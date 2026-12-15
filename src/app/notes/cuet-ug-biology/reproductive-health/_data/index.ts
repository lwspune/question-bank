import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_RH_CONTRACEPTION_NOTE } from "./contraception";
import { CUET_BI_RH_HEALTH_NOTE } from "./health";

export { CUET_BI_RH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/reproductive-health/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-rh-` here and `cuetbrh-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/reproductive-health.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_RH_NOTES: Record<string, SubtopicNote> = {
  "cuetb-rh-contraception": CUET_BI_RH_CONTRACEPTION_NOTE,
  "cuetb-rh-health": CUET_BI_RH_HEALTH_NOTE,
};

export const CUET_BI_RH_SLUGS = Object.keys(CUET_BI_RH_NOTES);
