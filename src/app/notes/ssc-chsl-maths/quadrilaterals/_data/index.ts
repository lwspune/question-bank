import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_QU_PROPERTIES_NOTE } from "./properties";

export { CHSL_QUADRILATERALS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/quadrilaterals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-qu-` here and `chslqu-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/quadrilaterals.ts). Order matches `subtopicOrder`.
 */
export const CHSL_QUADRILATERALS_NOTES: Record<string, SubtopicNote> = {
  "chsl-qu-properties": CHSL_QU_PROPERTIES_NOTE,
};

export const CHSL_QUADRILATERALS_SLUGS = Object.keys(CHSL_QUADRILATERALS_NOTES);
