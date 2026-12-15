import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_AR_LIQUIDITY_NOTE } from "./liquidity";
import { CUET_AC_AR_ACTIVITY_NOTE } from "./activity";

export { CUET_AC_AR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/accounting-ratios/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-ar-` here and `cuetaar-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/accounting-ratios.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_AR_NOTES: Record<string, SubtopicNote> = {
  "cueta-ar-liquidity": CUET_AC_AR_LIQUIDITY_NOTE,
  "cueta-ar-activity": CUET_AC_AR_ACTIVITY_NOTE,
};

export const CUET_AC_AR_SLUGS = Object.keys(CUET_AC_AR_NOTES);
