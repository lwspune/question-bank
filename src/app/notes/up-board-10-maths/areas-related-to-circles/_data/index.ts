import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_AR_SECTOR_NOTE } from "./sector";
import { UT_MA_AR_SEGMENT_NOTE } from "./segment";

export { UT_MA_AR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/areas-related-to-circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-ar-` here and `utmar-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_AR_NOTES: Record<string, SubtopicNote> = {
  "utm-ar-sector": UT_MA_AR_SECTOR_NOTE,
  "utm-ar-segment": UT_MA_AR_SEGMENT_NOTE,
};

export const UT_MA_AR_SLUGS = Object.keys(UT_MA_AR_NOTES);
