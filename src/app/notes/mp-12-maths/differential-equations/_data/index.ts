import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_DE_ORDER_NOTE } from "./order";
import { MP_MA_DE_SOLUTIONS_NOTE } from "./solutions";
import { MP_MA_DE_SEPARABLE_NOTE } from "./separable";
import { MP_MA_DE_HOMOGENEOUS_NOTE } from "./homogeneous";
import { MP_MA_DE_LINEAR_NOTE } from "./linear";

export { MP_MA_DE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/differential-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-de-` here and `mpmde-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_DE_NOTES: Record<string, SubtopicNote> = {
  "mpm-de-order": MP_MA_DE_ORDER_NOTE,
  "mpm-de-solutions": MP_MA_DE_SOLUTIONS_NOTE,
  "mpm-de-separable": MP_MA_DE_SEPARABLE_NOTE,
  "mpm-de-homogeneous": MP_MA_DE_HOMOGENEOUS_NOTE,
  "mpm-de-linear": MP_MA_DE_LINEAR_NOTE,
};

export const MP_MA_DE_SLUGS = Object.keys(MP_MA_DE_NOTES);
