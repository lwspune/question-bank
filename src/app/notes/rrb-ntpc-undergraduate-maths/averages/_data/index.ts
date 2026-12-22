import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_AV_SUM_NOTE } from "./sum";
import { RRU_AV_CHANGE_NOTE } from "./change";
import { RRU_AV_WEIGHTED_NOTE } from "./weighted";

export { RRU_AVERAGES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/averages/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-av-` here and `rruav-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/averages.ts). Order matches `subtopicOrder`.
 */
export const RRU_AVERAGES_NOTES: Record<string, SubtopicNote> = {
  "rru-av-sum": RRU_AV_SUM_NOTE,
  "rru-av-change": RRU_AV_CHANGE_NOTE,
  "rru-av-weighted": RRU_AV_WEIGHTED_NOTE,
};

export const RRU_AVERAGES_SLUGS = Object.keys(RRU_AVERAGES_NOTES);
