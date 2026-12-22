import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_ST_MEAN_NOTE } from "./mean";
import { MT_MA_ST_MODE_NOTE } from "./mode";

export { MT_MA_ST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-st-` here and `mtmst-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_ST_NOTES: Record<string, SubtopicNote> = {
  "mtm-st-mean": MT_MA_ST_MEAN_NOTE,
  "mtm-st-mode": MT_MA_ST_MODE_NOTE,
};

export const MT_MA_ST_SLUGS = Object.keys(MT_MA_ST_NOTES);
