import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_ST_UNGROUPED_NOTE } from "./ungrouped";
import { BT_MA_ST_MEAN_NOTE } from "./mean";
import { BT_MA_ST_MODE_NOTE } from "./mode";
import { BT_MA_ST_MEDIAN_NOTE } from "./median";
import { BT_MA_ST_CUMULATIVE_NOTE } from "./cumulative";

export { BT_MA_ST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-st-` here and `btmst-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_ST_NOTES: Record<string, SubtopicNote> = {
  "btm-st-ungrouped": BT_MA_ST_UNGROUPED_NOTE,
  "btm-st-mean": BT_MA_ST_MEAN_NOTE,
  "btm-st-mode": BT_MA_ST_MODE_NOTE,
  "btm-st-median": BT_MA_ST_MEDIAN_NOTE,
  "btm-st-cumulative": BT_MA_ST_CUMULATIVE_NOTE,
};

export const BT_MA_ST_SLUGS = Object.keys(BT_MA_ST_NOTES);
