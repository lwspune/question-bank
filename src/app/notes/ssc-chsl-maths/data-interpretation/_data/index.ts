import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_DI_READING_NOTE } from "./reading";
import { CHSL_DI_PERCENT_NOTE } from "./percent";
import { CHSL_DI_SHARES_NOTE } from "./shares";

export { CHSL_DATA_INTERPRETATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/data-interpretation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-di-` here and `chsldi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/data-interpretation.ts). Order matches `subtopicOrder`.
 */
export const CHSL_DATA_INTERPRETATION_NOTES: Record<string, SubtopicNote> = {
  "chsl-di-reading": CHSL_DI_READING_NOTE,
  "chsl-di-percent": CHSL_DI_PERCENT_NOTE,
  "chsl-di-shares": CHSL_DI_SHARES_NOTE,
};

export const CHSL_DATA_INTERPRETATION_SLUGS = Object.keys(CHSL_DATA_INTERPRETATION_NOTES);
