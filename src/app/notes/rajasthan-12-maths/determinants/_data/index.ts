import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_DT_VALUE_NOTE } from "./value";
import { RJ_MA_DT_TRIANGLE_NOTE } from "./triangle";
import { RJ_MA_DT_ADJOINT_NOTE } from "./adjoint";
import { RJ_MA_DT_SYSTEM_NOTE } from "./system";

export { RJ_MA_DT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/determinants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-dt-` here and `rjmdt-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_DT_NOTES: Record<string, SubtopicNote> = {
  "rjm-dt-value": RJ_MA_DT_VALUE_NOTE,
  "rjm-dt-triangle": RJ_MA_DT_TRIANGLE_NOTE,
  "rjm-dt-adjoint": RJ_MA_DT_ADJOINT_NOTE,
  "rjm-dt-system": RJ_MA_DT_SYSTEM_NOTE,
};

export const RJ_MA_DT_SLUGS = Object.keys(RJ_MA_DT_NOTES);
