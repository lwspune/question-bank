import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_QE_FORMING_NOTE } from "./forming";
import { UT_MA_QE_FACTORISATION_NOTE } from "./factorisation";
import { UT_MA_QE_DISCRIMINANT_NOTE } from "./discriminant";

export { UT_MA_QE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/quadratic-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-qe-` here and `utmqe-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_QE_NOTES: Record<string, SubtopicNote> = {
  "utm-qe-forming": UT_MA_QE_FORMING_NOTE,
  "utm-qe-factorisation": UT_MA_QE_FACTORISATION_NOTE,
  "utm-qe-discriminant": UT_MA_QE_DISCRIMINANT_NOTE,
};

export const UT_MA_QE_SLUGS = Object.keys(UT_MA_QE_NOTES);
