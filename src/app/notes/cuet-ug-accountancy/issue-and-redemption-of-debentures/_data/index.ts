import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_DB_KINDS_NOTE } from "./kinds";
import { CUET_AC_DB_ISSUE_NOTE } from "./issue";

export { CUET_AC_DB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/issue-and-redemption-of-debentures/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-db-` here and `cuetadb-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/issue-and-redemption-of-debentures.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_DB_NOTES: Record<string, SubtopicNote> = {
  "cueta-db-kinds": CUET_AC_DB_KINDS_NOTE,
  "cueta-db-issue": CUET_AC_DB_ISSUE_NOTE,
};

export const CUET_AC_DB_SLUGS = Object.keys(CUET_AC_DB_NOTES);
