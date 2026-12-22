import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_GIE_POPULATION_NOTE } from "./population";
import { CHSL_GIE_RESOURCES_NOTE } from "./resources";

export { CHSL_INDIAN_ECONOMY_RESOURCES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-geography/indian-economy-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-gie-` here and `chslgie-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/indian-economy-resources.ts). Order matches `subtopicOrder`.
 */
export const CHSL_INDIAN_ECONOMY_RESOURCES_NOTES: Record<string, SubtopicNote> = {
  "chsl-gie-population": CHSL_GIE_POPULATION_NOTE,
  "chsl-gie-resources": CHSL_GIE_RESOURCES_NOTE,
};

export const CHSL_INDIAN_ECONOMY_RESOURCES_SLUGS = Object.keys(CHSL_INDIAN_ECONOMY_RESOURCES_NOTES);
