import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_DT_PROPERTIES_NOTE } from "./properties";
import { MP_MA_DT_AREA_NOTE } from "./area";
import { MP_MA_DT_INVERSE_NOTE } from "./inverse";
import { MP_MA_DT_EQUATIONS_NOTE } from "./equations";

export { MP_MA_DT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/determinants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-dt-` here and `mpmdt-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_DT_NOTES: Record<string, SubtopicNote> = {
  "mpm-dt-properties": MP_MA_DT_PROPERTIES_NOTE,
  "mpm-dt-area": MP_MA_DT_AREA_NOTE,
  "mpm-dt-inverse": MP_MA_DT_INVERSE_NOTE,
  "mpm-dt-equations": MP_MA_DT_EQUATIONS_NOTE,
};

export const MP_MA_DT_SLUGS = Object.keys(MP_MA_DT_NOTES);
