import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_AI_AREAS_NOTE } from "./areas";

export { CUET_MA_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/application-of-integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-ai-` here and `cuetmai-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/application-of-integrals.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_AI_NOTES: Record<string, SubtopicNote> = {
  "cuetm-ai-areas": CUET_MA_AI_AREAS_NOTE,
};

export const CUET_MA_AI_SLUGS = Object.keys(CUET_MA_AI_NOTES);
