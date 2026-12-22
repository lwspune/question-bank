import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_CG_LINES_NOTE } from "./lines";

export { CHSL_COORDINATE_GEOMETRY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/coordinate-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-cg-` here and `chslcg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/coordinate-geometry.ts). Order matches `subtopicOrder`.
 */
export const CHSL_COORDINATE_GEOMETRY_NOTES: Record<string, SubtopicNote> = {
  "chsl-cg-lines": CHSL_CG_LINES_NOTE,
};

export const CHSL_COORDINATE_GEOMETRY_SLUGS = Object.keys(CHSL_COORDINATE_GEOMETRY_NOTES);
