import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_QE_FACTORISATION_NOTE } from "./factorisation";
import { RT_MA_QE_FORMULA_NOTE } from "./formula";
import { RT_MA_QE_DISCRIMINANT_NOTE } from "./discriminant";

export { RT_MA_QE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/quadratic-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-qe-` here and `rtmqe-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_QE_NOTES: Record<string, SubtopicNote> = {
  "rtm-qe-factorisation": RT_MA_QE_FACTORISATION_NOTE,
  "rtm-qe-formula": RT_MA_QE_FORMULA_NOTE,
  "rtm-qe-discriminant": RT_MA_QE_DISCRIMINANT_NOTE,
};

export const RT_MA_QE_SLUGS = Object.keys(RT_MA_QE_NOTES);
