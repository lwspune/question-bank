import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_PO_GEOMETRIC_NOTE } from "./geometric";
import { CT_MA_PO_ZEROES_COEFFICIENTS_NOTE } from "./zeroes-coefficients";
import { CT_MA_PO_FORMING_NOTE } from "./forming";

export { CT_MA_PO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/polynomials/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-po-` here and `ctmpo-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_PO_NOTES: Record<string, SubtopicNote> = {
  "ctm-po-geometric": CT_MA_PO_GEOMETRIC_NOTE,
  "ctm-po-zeroes-coefficients": CT_MA_PO_ZEROES_COEFFICIENTS_NOTE,
  "ctm-po-forming": CT_MA_PO_FORMING_NOTE,
};

export const CT_MA_PO_SLUGS = Object.keys(CT_MA_PO_NOTES);
