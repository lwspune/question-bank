import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RMN_GRIDS_NOTE } from "./grids";

export { CHSL_MISSING_NUMBER_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/missing-number/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rmn-` here and `chslrmn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/missing-number.ts). Order matches `subtopicOrder`.
 */
export const CHSL_MISSING_NUMBER_NOTES: Record<string, SubtopicNote> = {
  "chsl-rmn-grids": CHSL_RMN_GRIDS_NOTE,
};

export const CHSL_MISSING_NUMBER_SLUGS = Object.keys(CHSL_MISSING_NUMBER_NOTES);
