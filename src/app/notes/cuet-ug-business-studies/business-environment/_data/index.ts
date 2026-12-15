import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_BE_ENVIRONMENT_NOTE } from "./environment";

export { CUET_BS_BE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/business-environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-be-` here and `cuetsbe-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/business-environment.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_BE_NOTES: Record<string, SubtopicNote> = {
  "cuets-be-environment": CUET_BS_BE_ENVIRONMENT_NOTE,
};

export const CUET_BS_BE_SLUGS = Object.keys(CUET_BS_BE_NOTES);
