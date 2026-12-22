import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_ST_MEAN_NOTE } from "./mean";
import { RRB_ST_MEDIAN_NOTE } from "./median";
import { RRB_ST_MODE_NOTE } from "./mode";
import { RRB_ST_EMPIRICAL_NOTE } from "./empirical";

export { RRB_STATISTICS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-st-` here and `rrbst-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/statistics.ts). Order matches `subtopicOrder`.
 */
export const RRB_STATISTICS_NOTES: Record<string, SubtopicNote> = {
  "rrb-st-mean": RRB_ST_MEAN_NOTE,
  "rrb-st-median": RRB_ST_MEDIAN_NOTE,
  "rrb-st-mode": RRB_ST_MODE_NOTE,
  "rrb-st-empirical": RRB_ST_EMPIRICAL_NOTE,
};

export const RRB_STATISTICS_SLUGS = Object.keys(RRB_STATISTICS_NOTES);
