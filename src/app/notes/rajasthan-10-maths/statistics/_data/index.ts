import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_ST_UNGROUPED_NOTE } from "./ungrouped";
import { RT_MA_ST_MEAN_NOTE } from "./mean";
import { RT_MA_ST_MODE_NOTE } from "./mode";
import { RT_MA_ST_MEDIAN_NOTE } from "./median";

export { RT_MA_ST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-st-` here and `rtmst-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_ST_NOTES: Record<string, SubtopicNote> = {
  "rtm-st-ungrouped": RT_MA_ST_UNGROUPED_NOTE,
  "rtm-st-mean": RT_MA_ST_MEAN_NOTE,
  "rtm-st-mode": RT_MA_ST_MODE_NOTE,
  "rtm-st-median": RT_MA_ST_MEDIAN_NOTE,
};

export const RT_MA_ST_SLUGS = Object.keys(RT_MA_ST_NOTES);
