import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_AR_SECTOR_NOTE } from "./sector";
import { CT_MA_AR_SEGMENT_NOTE } from "./segment";

export { CT_MA_AR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/areas-related-to-circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-ar-` here and `ctmar-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_AR_NOTES: Record<string, SubtopicNote> = {
  "ctm-ar-sector": CT_MA_AR_SECTOR_NOTE,
  "ctm-ar-segment": CT_MA_AR_SEGMENT_NOTE,
};

export const CT_MA_AR_SLUGS = Object.keys(CT_MA_AR_NOTES);
