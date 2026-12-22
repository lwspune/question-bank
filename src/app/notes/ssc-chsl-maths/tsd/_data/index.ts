import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_TD_BASICS_NOTE } from "./basics";
import { CHSL_TD_AVERAGE_NOTE } from "./average";
import { CHSL_TD_RELATIVE_NOTE } from "./relative";

export { CHSL_TSD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/tsd/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-td-` here and `chsltd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/tsd.ts). Order matches `subtopicOrder`.
 */
export const CHSL_TSD_NOTES: Record<string, SubtopicNote> = {
  "chsl-td-basics": CHSL_TD_BASICS_NOTE,
  "chsl-td-average": CHSL_TD_AVERAGE_NOTE,
  "chsl-td-relative": CHSL_TD_RELATIVE_NOTE,
};

export const CHSL_TSD_SLUGS = Object.keys(CHSL_TSD_NOTES);
