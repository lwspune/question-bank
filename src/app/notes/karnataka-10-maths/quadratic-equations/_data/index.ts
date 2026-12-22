import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_QE_FORMING_NOTE } from "./forming";
import { KT_MA_QE_FACTORISATION_NOTE } from "./factorisation";
import { KT_MA_QE_FORMULA_NOTE } from "./formula";
import { KT_MA_QE_DISCRIMINANT_NOTE } from "./discriminant";

export { KT_MA_QE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/quadratic-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-qe-` here and `ktmqe-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_QE_NOTES: Record<string, SubtopicNote> = {
  "ktm-qe-forming": KT_MA_QE_FORMING_NOTE,
  "ktm-qe-factorisation": KT_MA_QE_FACTORISATION_NOTE,
  "ktm-qe-formula": KT_MA_QE_FORMULA_NOTE,
  "ktm-qe-discriminant": KT_MA_QE_DISCRIMINANT_NOTE,
};

export const KT_MA_QE_SLUGS = Object.keys(KT_MA_QE_NOTES);
