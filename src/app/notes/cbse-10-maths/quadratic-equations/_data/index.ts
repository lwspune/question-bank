import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_QE_FORMING_NOTE } from "./forming";
import { CT_MA_QE_FACTORISATION_NOTE } from "./factorisation";
import { CT_MA_QE_NATURE_NOTE } from "./nature";

export { CT_MA_QE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/quadratic-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-qe-` here and `ctmqe-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_QE_NOTES: Record<string, SubtopicNote> = {
  "ctm-qe-forming": CT_MA_QE_FORMING_NOTE,
  "ctm-qe-factorisation": CT_MA_QE_FACTORISATION_NOTE,
  "ctm-qe-nature": CT_MA_QE_NATURE_NOTE,
};

export const CT_MA_QE_SLUGS = Object.keys(CT_MA_QE_NOTES);
