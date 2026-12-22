import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RNV_SERIES_NOTE } from "./series";
import { CHSL_RNV_GRIDS_NOTE } from "./grids";

export { CHSL_NON_VERBAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/non-verbal/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rnv-` here and `chslrnv-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/non-verbal.ts). Order matches `subtopicOrder`.
 */
export const CHSL_NON_VERBAL_NOTES: Record<string, SubtopicNote> = {
  "chsl-rnv-series": CHSL_RNV_SERIES_NOTE,
  "chsl-rnv-grids": CHSL_RNV_GRIDS_NOTE,
};

export const CHSL_NON_VERBAL_SLUGS = Object.keys(CHSL_NON_VERBAL_NOTES);
