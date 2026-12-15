import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_CA_SYSTEM_NOTE } from "./system";

export { CUET_AC_CA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/computerised-accounting-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-ca-` here and `cuetaca-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/computerised-accounting-system.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_CA_NOTES: Record<string, SubtopicNote> = {
  "cueta-ca-system": CUET_AC_CA_SYSTEM_NOTE,
};

export const CUET_AC_CA_SLUGS = Object.keys(CUET_AC_CA_NOTES);
