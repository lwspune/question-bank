import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_SP_WORKING_NOTE } from "./working";

export { CUET_AC_SP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/spreadsheet/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-sp-` here and `cuetasp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/spreadsheet.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_SP_NOTES: Record<string, SubtopicNote> = {
  "cueta-sp-working": CUET_AC_SP_WORKING_NOTE,
};

export const CUET_AC_SP_SLUGS = Object.keys(CUET_AC_SP_NOTES);
