import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_TW_RATES_NOTE } from "./rates";
import { CHSL_TW_EFFICIENCY_NOTE } from "./efficiency";
import { CHSL_TW_STAGES_NOTE } from "./stages";

export { CHSL_TIME_WORK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/time-work/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-tw-` here and `chsltw-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/time-work.ts). Order matches `subtopicOrder`.
 */
export const CHSL_TIME_WORK_NOTES: Record<string, SubtopicNote> = {
  "chsl-tw-rates": CHSL_TW_RATES_NOTE,
  "chsl-tw-efficiency": CHSL_TW_EFFICIENCY_NOTE,
  "chsl-tw-stages": CHSL_TW_STAGES_NOTE,
};

export const CHSL_TIME_WORK_SLUGS = Object.keys(CHSL_TIME_WORK_NOTES);
