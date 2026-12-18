import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_ST_MEAN_NOTE } from "./mean";
import { UT_MA_ST_MODE_NOTE } from "./mode";
import { UT_MA_ST_MEDIAN_NOTE } from "./median";

export { UT_MA_ST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-st-` here and `utmst-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_ST_NOTES: Record<string, SubtopicNote> = {
  "utm-st-mean": UT_MA_ST_MEAN_NOTE,
  "utm-st-mode": UT_MA_ST_MODE_NOTE,
  "utm-st-median": UT_MA_ST_MEDIAN_NOTE,
};

export const UT_MA_ST_SLUGS = Object.keys(UT_MA_ST_NOTES);
