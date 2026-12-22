import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_SV_SOLIDS_NOTE } from "./solids";
import { MT_MA_SV_SURFACE_NOTE } from "./surface";
import { MT_MA_SV_VOLUME_NOTE } from "./volume";

export { MT_MA_SV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/surface-areas-and-volumes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-sv-` here and `mtmsv-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_SV_NOTES: Record<string, SubtopicNote> = {
  "mtm-sv-solids": MT_MA_SV_SOLIDS_NOTE,
  "mtm-sv-surface": MT_MA_SV_SURFACE_NOTE,
  "mtm-sv-volume": MT_MA_SV_VOLUME_NOTE,
};

export const MT_MA_SV_SLUGS = Object.keys(MT_MA_SV_NOTES);
