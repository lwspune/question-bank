import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_SV_SURFACE_NOTE } from "./surface";
import { CT_MA_SV_VOLUME_NOTE } from "./volume";

export { CT_MA_SV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/surface-areas-and-volumes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-sv-` here and `ctmsv-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_SV_NOTES: Record<string, SubtopicNote> = {
  "ctm-sv-surface": CT_MA_SV_SURFACE_NOTE,
  "ctm-sv-volume": CT_MA_SV_VOLUME_NOTE,
};

export const CT_MA_SV_SLUGS = Object.keys(CT_MA_SV_NOTES);
