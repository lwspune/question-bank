import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_AT_ELEVATION_NOTE } from "./elevation";
import { CT_MA_AT_DEPRESSION_NOTE } from "./depression";

export { CT_MA_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/some-applications-of-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-at-` here and `ctmat-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_AT_NOTES: Record<string, SubtopicNote> = {
  "ctm-at-elevation": CT_MA_AT_ELEVATION_NOTE,
  "ctm-at-depression": CT_MA_AT_DEPRESSION_NOTE,
};

export const CT_MA_AT_SLUGS = Object.keys(CT_MA_AT_NOTES);
