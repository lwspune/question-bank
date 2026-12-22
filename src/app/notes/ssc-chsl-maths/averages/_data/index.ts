import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_AV_SUM_NOTE } from "./sum";
import { CHSL_AV_CHANGE_NOTE } from "./change";

export { CHSL_AVERAGES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/averages/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-av-` here and `chslav-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/averages.ts). Order matches `subtopicOrder`.
 */
export const CHSL_AVERAGES_NOTES: Record<string, SubtopicNote> = {
  "chsl-av-sum": CHSL_AV_SUM_NOTE,
  "chsl-av-change": CHSL_AV_CHANGE_NOTE,
};

export const CHSL_AVERAGES_SLUGS = Object.keys(CHSL_AVERAGES_NOTES);
