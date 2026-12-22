import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_TG_DIRECTION_NOTE } from "./direction";
import { RJ_MA_TG_EQUATION_NOTE } from "./equation";
import { RJ_MA_TG_LINESANGLE_NOTE } from "./linesangle";
import { RJ_MA_TG_SKEWGAP_NOTE } from "./skewgap";
import { RJ_MA_TG_PLANEFORM_NOTE } from "./planeform";
import { RJ_MA_TG_PLANESANGLE_NOTE } from "./planesangle";

export { RJ_MA_TG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/three-dimensional-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-tg-` here and `rjmtg-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_TG_NOTES: Record<string, SubtopicNote> = {
  "rjm-tg-direction": RJ_MA_TG_DIRECTION_NOTE,
  "rjm-tg-equation": RJ_MA_TG_EQUATION_NOTE,
  "rjm-tg-linesangle": RJ_MA_TG_LINESANGLE_NOTE,
  "rjm-tg-skewgap": RJ_MA_TG_SKEWGAP_NOTE,
  "rjm-tg-planeform": RJ_MA_TG_PLANEFORM_NOTE,
  "rjm-tg-planesangle": RJ_MA_TG_PLANESANGLE_NOTE,
};

export const RJ_MA_TG_SLUGS = Object.keys(RJ_MA_TG_NOTES);
