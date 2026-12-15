import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_PF_DEED_NOTE } from "./deed";
import { CUET_AC_PF_APPROPRIATION_NOTE } from "./appropriation";
import { CUET_AC_PF_GUARANTEE_NOTE } from "./guarantee";

export { CUET_AC_PF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/accounting-for-partnership-firms-fundamentals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-pf-` here and `cuetapf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/accounting-for-partnership-firms-fundamentals.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_PF_NOTES: Record<string, SubtopicNote> = {
  "cueta-pf-deed": CUET_AC_PF_DEED_NOTE,
  "cueta-pf-appropriation": CUET_AC_PF_APPROPRIATION_NOTE,
  "cueta-pf-guarantee": CUET_AC_PF_GUARANTEE_NOTE,
};

export const CUET_AC_PF_SLUGS = Object.keys(CUET_AC_PF_NOTES);
