import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_DT_PROPERTIES_NOTE } from "./properties";
import { UP_MA_DT_ADJOINT_NOTE } from "./adjoint";
import { UP_MA_DT_SOLVING_NOTE } from "./solving";

export { UP_MA_DT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/determinants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-dt-` here and `upmdt-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_DT_NOTES: Record<string, SubtopicNote> = {
  "upm-dt-properties": UP_MA_DT_PROPERTIES_NOTE,
  "upm-dt-adjoint": UP_MA_DT_ADJOINT_NOTE,
  "upm-dt-solving": UP_MA_DT_SOLVING_NOTE,
};

export const UP_MA_DT_SLUGS = Object.keys(UP_MA_DT_NOTES);
