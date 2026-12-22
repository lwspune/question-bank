import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_PO_GEOMETRY_NOTE } from "./geometry";
import { KT_MA_PO_COEFFICIENTS_NOTE } from "./coefficients";
import { KT_MA_PO_DIVISION_NOTE } from "./division";

export { KT_MA_PO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/polynomials/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-po-` here and `ktmpo-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_PO_NOTES: Record<string, SubtopicNote> = {
  "ktm-po-geometry": KT_MA_PO_GEOMETRY_NOTE,
  "ktm-po-coefficients": KT_MA_PO_COEFFICIENTS_NOTE,
  "ktm-po-division": KT_MA_PO_DIVISION_NOTE,
};

export const KT_MA_PO_SLUGS = Object.keys(KT_MA_PO_NOTES);
