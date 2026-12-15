import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_DI_ELEMENTS_NOTE } from "./elements";
import { CUET_BS_DI_MOTIVATION_NOTE } from "./motivation";

export { CUET_BS_DI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/directing/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-di-` here and `cuetsdi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/directing.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_DI_NOTES: Record<string, SubtopicNote> = {
  "cuets-di-elements": CUET_BS_DI_ELEMENTS_NOTE,
  "cuets-di-motivation": CUET_BS_DI_MOTIVATION_NOTE,
};

export const CUET_BS_DI_SLUGS = Object.keys(CUET_BS_DI_NOTES);
