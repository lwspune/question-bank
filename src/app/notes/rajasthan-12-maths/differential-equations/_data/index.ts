import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_DE_ORDER_NOTE } from "./order";
import { RJ_MA_DE_SOLUTIONS_NOTE } from "./solutions";
import { RJ_MA_DE_SEPARABLE_NOTE } from "./separable";
import { RJ_MA_DE_LINEAR_NOTE } from "./linear";

export { RJ_MA_DE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/differential-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-de-` here and `rjmde-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_DE_NOTES: Record<string, SubtopicNote> = {
  "rjm-de-order": RJ_MA_DE_ORDER_NOTE,
  "rjm-de-solutions": RJ_MA_DE_SOLUTIONS_NOTE,
  "rjm-de-separable": RJ_MA_DE_SEPARABLE_NOTE,
  "rjm-de-linear": RJ_MA_DE_LINEAR_NOTE,
};

export const RJ_MA_DE_SLUGS = Object.keys(RJ_MA_DE_NOTES);
