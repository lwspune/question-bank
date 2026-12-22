import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_PO_DEGREE_NOTE } from "./degree";
import { BT_MA_PO_COEFFICIENTS_NOTE } from "./coefficients";
import { BT_MA_PO_FORMING_NOTE } from "./forming";
import { BT_MA_PO_DIVISION_NOTE } from "./division";

export { BT_MA_PO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/polynomials/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-po-` here and `btmpo-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_PO_NOTES: Record<string, SubtopicNote> = {
  "btm-po-degree": BT_MA_PO_DEGREE_NOTE,
  "btm-po-coefficients": BT_MA_PO_COEFFICIENTS_NOTE,
  "btm-po-forming": BT_MA_PO_FORMING_NOTE,
  "btm-po-division": BT_MA_PO_DIVISION_NOTE,
};

export const BT_MA_PO_SLUGS = Object.keys(BT_MA_PO_NOTES);
