import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_ST_MEAN_NOTE } from "./mean";
import { CT_MA_ST_MODE_NOTE } from "./mode";
import { CT_MA_ST_MEDIAN_NOTE } from "./median";

export { CT_MA_ST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-st-` here and `ctmst-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_ST_NOTES: Record<string, SubtopicNote> = {
  "ctm-st-mean": CT_MA_ST_MEAN_NOTE,
  "ctm-st-mode": CT_MA_ST_MODE_NOTE,
  "ctm-st-median": CT_MA_ST_MEDIAN_NOTE,
};

export const CT_MA_ST_SLUGS = Object.keys(CT_MA_ST_NOTES);
