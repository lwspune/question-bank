import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_SC_COMPANY_NOTE } from "./company";
import { CUET_AC_SC_ISSUE_NOTE } from "./issue";
import { CUET_AC_SC_FORFEITURE_NOTE } from "./forfeiture";

export { CUET_AC_SC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/accounting-for-share-capital/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-sc-` here and `cuetasc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/accounting-for-share-capital.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_SC_NOTES: Record<string, SubtopicNote> = {
  "cueta-sc-company": CUET_AC_SC_COMPANY_NOTE,
  "cueta-sc-issue": CUET_AC_SC_ISSUE_NOTE,
  "cueta-sc-forfeiture": CUET_AC_SC_FORFEITURE_NOTE,
};

export const CUET_AC_SC_SLUGS = Object.keys(CUET_AC_SC_NOTES);
