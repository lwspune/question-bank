import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_QE_FORMING_NOTE } from "./forming";
import { BT_MA_QE_FACTORISATION_NOTE } from "./factorisation";
import { BT_MA_QE_FORMULA_NOTE } from "./formula";
import { BT_MA_QE_DISCRIMINANT_NOTE } from "./discriminant";

export { BT_MA_QE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/quadratic-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-qe-` here and `btmqe-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_QE_NOTES: Record<string, SubtopicNote> = {
  "btm-qe-forming": BT_MA_QE_FORMING_NOTE,
  "btm-qe-factorisation": BT_MA_QE_FACTORISATION_NOTE,
  "btm-qe-formula": BT_MA_QE_FORMULA_NOTE,
  "btm-qe-discriminant": BT_MA_QE_DISCRIMINANT_NOTE,
};

export const BT_MA_QE_SLUGS = Object.keys(BT_MA_QE_NOTES);
