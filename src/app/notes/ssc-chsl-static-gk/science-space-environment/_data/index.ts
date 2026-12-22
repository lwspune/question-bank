import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_SSE_PARKS_SPACE_NOTE } from "./parks-space";

export { CHSL_SCIENCE_SPACE_ENVIRONMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-static-gk/science-space-environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-sse-` here and `chslsse-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/science-space-environment.ts). Order matches `subtopicOrder`.
 */
export const CHSL_SCIENCE_SPACE_ENVIRONMENT_NOTES: Record<string, SubtopicNote> = {
  "chsl-sse-parks-space": CHSL_SSE_PARKS_SPACE_NOTE,
};

export const CHSL_SCIENCE_SPACE_ENVIRONMENT_SLUGS = Object.keys(CHSL_SCIENCE_SPACE_ENVIRONMENT_NOTES);
