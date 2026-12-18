import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_AT_ELEVATION_NOTE } from "./elevation";
import { UT_MA_AT_DEPRESSION_NOTE } from "./depression";

export { UT_MA_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/some-applications-of-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-at-` here and `utmat-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_AT_NOTES: Record<string, SubtopicNote> = {
  "utm-at-elevation": UT_MA_AT_ELEVATION_NOTE,
  "utm-at-depression": UT_MA_AT_DEPRESSION_NOTE,
};

export const UT_MA_AT_SLUGS = Object.keys(UT_MA_AT_NOTES);
