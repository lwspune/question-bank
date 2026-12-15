import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_AD_RATIOS_NOTE } from "./ratios";
import { CUET_AC_AD_ADJUSTMENTS_NOTE } from "./adjustments";

export { CUET_AC_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/admission-of-a-partner/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-ad-` here and `cuetaad-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/admission-of-a-partner.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_AD_NOTES: Record<string, SubtopicNote> = {
  "cueta-ad-ratios": CUET_AC_AD_RATIOS_NOTE,
  "cueta-ad-adjustments": CUET_AC_AD_ADJUSTMENTS_NOTE,
};

export const CUET_AC_AD_SLUGS = Object.keys(CUET_AC_AD_NOTES);
