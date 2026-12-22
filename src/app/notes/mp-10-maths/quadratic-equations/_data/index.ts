import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_QE_FORMING_NOTE } from "./forming";
import { MT_MA_QE_FACTORISATION_NOTE } from "./factorisation";
import { MT_MA_QE_FORMULA_NOTE } from "./formula";
import { MT_MA_QE_DISCRIMINANT_NOTE } from "./discriminant";

export { MT_MA_QE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/quadratic-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-qe-` here and `mtmqe-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_QE_NOTES: Record<string, SubtopicNote> = {
  "mtm-qe-forming": MT_MA_QE_FORMING_NOTE,
  "mtm-qe-factorisation": MT_MA_QE_FACTORISATION_NOTE,
  "mtm-qe-formula": MT_MA_QE_FORMULA_NOTE,
  "mtm-qe-discriminant": MT_MA_QE_DISCRIMINANT_NOTE,
};

export const MT_MA_QE_SLUGS = Object.keys(MT_MA_QE_NOTES);
