import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_PO_GEOMETRY_NOTE } from "./geometry";
import { MT_MA_PO_COEFFICIENTS_NOTE } from "./coefficients";
import { MT_MA_PO_BUILDING_NOTE } from "./building";

export { MT_MA_PO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/polynomials/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-po-` here and `mtmpo-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_PO_NOTES: Record<string, SubtopicNote> = {
  "mtm-po-geometry": MT_MA_PO_GEOMETRY_NOTE,
  "mtm-po-coefficients": MT_MA_PO_COEFFICIENTS_NOTE,
  "mtm-po-building": MT_MA_PO_BUILDING_NOTE,
};

export const MT_MA_PO_SLUGS = Object.keys(MT_MA_PO_NOTES);
