import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_PO_GRAPH_NOTE } from "./graph";
import { UT_MA_PO_ZEROES_NOTE } from "./zeroes";

export { UT_MA_PO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/polynomials/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-po-` here and `utmpo-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_PO_NOTES: Record<string, SubtopicNote> = {
  "utm-po-graph": UT_MA_PO_GRAPH_NOTE,
  "utm-po-zeroes": UT_MA_PO_ZEROES_NOTE,
};

export const UT_MA_PO_SLUGS = Object.keys(UT_MA_PO_NOTES);
