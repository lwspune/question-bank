import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_CF_ACTIVITIES_NOTE } from "./activities";
import { CUET_AC_CF_PREPARING_NOTE } from "./preparing";

export { CUET_AC_CF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/cash-flow-statement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-cf-` here and `cuetacf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/cash-flow-statement.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_CF_NOTES: Record<string, SubtopicNote> = {
  "cueta-cf-activities": CUET_AC_CF_ACTIVITIES_NOTE,
  "cueta-cf-preparing": CUET_AC_CF_PREPARING_NOTE,
};

export const CUET_AC_CF_SLUGS = Object.keys(CUET_AC_CF_NOTES);
