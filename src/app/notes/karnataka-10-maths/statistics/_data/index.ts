import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_ST_MEAN_NOTE } from "./mean";
import { KT_MA_ST_MODE_NOTE } from "./mode";
import { KT_MA_ST_MEDIAN_NOTE } from "./median";
import { KT_MA_ST_OGIVE_NOTE } from "./ogive";

export { KT_MA_ST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-st-` here and `ktmst-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_ST_NOTES: Record<string, SubtopicNote> = {
  "ktm-st-mean": KT_MA_ST_MEAN_NOTE,
  "ktm-st-mode": KT_MA_ST_MODE_NOTE,
  "ktm-st-median": KT_MA_ST_MEDIAN_NOTE,
  "ktm-st-ogive": KT_MA_ST_OGIVE_NOTE,
};

export const KT_MA_ST_SLUGS = Object.keys(KT_MA_ST_NOTES);
