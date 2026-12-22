import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_SSE_ENVIRONMENT_NOTE } from "./environment";

export { RRU_SCIENCE_SPACE_ENVIRONMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-static-gk/science-space-environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-sse-` here and `rrusse-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/science-space-environment.ts). Order matches `subtopicOrder`.
 */
export const RRU_SCIENCE_SPACE_ENVIRONMENT_NOTES: Record<string, SubtopicNote> = {
  "rru-sse-environment": RRU_SSE_ENVIRONMENT_NOTE,
};

export const RRU_SCIENCE_SPACE_ENVIRONMENT_SLUGS = Object.keys(RRU_SCIENCE_SPACE_ENVIRONMENT_NOTES);
