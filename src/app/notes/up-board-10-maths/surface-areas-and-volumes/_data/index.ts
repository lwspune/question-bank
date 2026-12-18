import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_SV_SURFACE_NOTE } from "./surface-area";
import { UT_MA_SV_VOLUME_NOTE } from "./volume";

export { UT_MA_SV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/surface-areas-and-volumes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-sv-` here and `utmsv-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_SV_NOTES: Record<string, SubtopicNote> = {
  "utm-sv-surface-area": UT_MA_SV_SURFACE_NOTE,
  "utm-sv-volume": UT_MA_SV_VOLUME_NOTE,
};

export const UT_MA_SV_SLUGS = Object.keys(UT_MA_SV_NOTES);
