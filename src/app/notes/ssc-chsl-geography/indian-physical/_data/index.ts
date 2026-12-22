import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_GIP_LAND_NOTE } from "./land";
import { CHSL_GIP_WATER_NOTE } from "./water";

export { CHSL_INDIAN_PHYSICAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-geography/indian-physical/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-gip-` here and `chslgip-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/indian-physical.ts). Order matches `subtopicOrder`.
 */
export const CHSL_INDIAN_PHYSICAL_NOTES: Record<string, SubtopicNote> = {
  "chsl-gip-land": CHSL_GIP_LAND_NOTE,
  "chsl-gip-water": CHSL_GIP_WATER_NOTE,
};

export const CHSL_INDIAN_PHYSICAL_SLUGS = Object.keys(CHSL_INDIAN_PHYSICAL_NOTES);
