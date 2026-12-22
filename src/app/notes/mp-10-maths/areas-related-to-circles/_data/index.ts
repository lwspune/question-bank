import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_AR_SECTOR_NOTE } from "./sector";
import { MT_MA_AR_SEGMENT_NOTE } from "./segment";

export { MT_MA_AR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/areas-related-to-circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-ar-` here and `mtmar-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_AR_NOTES: Record<string, SubtopicNote> = {
  "mtm-ar-sector": MT_MA_AR_SECTOR_NOTE,
  "mtm-ar-segment": MT_MA_AR_SEGMENT_NOTE,
};

export const MT_MA_AR_SLUGS = Object.keys(MT_MA_AR_NOTES);
