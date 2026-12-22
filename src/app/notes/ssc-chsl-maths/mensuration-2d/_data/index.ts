import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_M2_POLYGONS_NOTE } from "./polygons";
import { CHSL_M2_CIRCLES_NOTE } from "./circles";

export { CHSL_MENSURATION_2D_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/mensuration-2d/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-m2-` here and `chslm2-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/mensuration-2d.ts). Order matches `subtopicOrder`.
 */
export const CHSL_MENSURATION_2D_NOTES: Record<string, SubtopicNote> = {
  "chsl-m2-polygons": CHSL_M2_POLYGONS_NOTE,
  "chsl-m2-circles": CHSL_M2_CIRCLES_NOTE,
};

export const CHSL_MENSURATION_2D_SLUGS = Object.keys(CHSL_MENSURATION_2D_NOTES);
