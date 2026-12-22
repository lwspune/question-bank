import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_AT_ELEVATION_NOTE } from "./elevation";

export { MT_MA_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/some-applications-of-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-at-` here and `mtmat-` on concept slugs.
 *
 * 1 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_AT_NOTES: Record<string, SubtopicNote> = {
  "mtm-at-elevation": MT_MA_AT_ELEVATION_NOTE,
};

export const MT_MA_AT_SLUGS = Object.keys(MT_MA_AT_NOTES);
