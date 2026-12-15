import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_AD_RATES_NOTE } from "./rates";
import { CUET_MA_AD_MONOTONIC_NOTE } from "./monotonic";
import { CUET_MA_AD_EXTREMA_NOTE } from "./extrema";

export { CUET_MA_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/application-of-derivatives/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-ad-` here and `cuetmad-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/application-of-derivatives.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_AD_NOTES: Record<string, SubtopicNote> = {
  "cuetm-ad-rates": CUET_MA_AD_RATES_NOTE,
  "cuetm-ad-monotonic": CUET_MA_AD_MONOTONIC_NOTE,
  "cuetm-ad-extrema": CUET_MA_AD_EXTREMA_NOTE,
};

export const CUET_MA_AD_SLUGS = Object.keys(CUET_MA_AD_NOTES);
