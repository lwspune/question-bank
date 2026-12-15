import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_FS_STATEMENTS_NOTE } from "./statements";

export { CUET_AC_FS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/financial-statements-of-a-company/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-fs-` here and `cuetafs-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/financial-statements-of-a-company.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_FS_NOTES: Record<string, SubtopicNote> = {
  "cueta-fs-statements": CUET_AC_FS_STATEMENTS_NOTE,
};

export const CUET_AC_FS_SLUGS = Object.keys(CUET_AC_FS_NOTES);
