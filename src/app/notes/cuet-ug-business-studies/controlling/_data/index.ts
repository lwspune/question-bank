import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_CO_IMPORTANCE_NOTE } from "./importance";
import { CUET_BS_CO_PROCESS_NOTE } from "./process";

export { CUET_BS_CO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/controlling/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-co-` here and `cuetsco-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/controlling.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_CO_NOTES: Record<string, SubtopicNote> = {
  "cuets-co-importance": CUET_BS_CO_IMPORTANCE_NOTE,
  "cuets-co-process": CUET_BS_CO_PROCESS_NOTE,
};

export const CUET_BS_CO_SLUGS = Object.keys(CUET_BS_CO_NOTES);
