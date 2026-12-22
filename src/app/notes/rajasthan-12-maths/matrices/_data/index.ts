import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_MT_TYPES_NOTE } from "./types";
import { RJ_MA_MT_EQUALITY_NOTE } from "./equality";
import { RJ_MA_MT_ADDITION_NOTE } from "./addition";
import { RJ_MA_MT_MULTIPLICATION_NOTE } from "./multiplication";
import { RJ_MA_MT_TRANSPOSE_NOTE } from "./transpose";

export { RJ_MA_MT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/matrices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-mt-` here and `rjmmt-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_MT_NOTES: Record<string, SubtopicNote> = {
  "rjm-mt-types": RJ_MA_MT_TYPES_NOTE,
  "rjm-mt-equality": RJ_MA_MT_EQUALITY_NOTE,
  "rjm-mt-addition": RJ_MA_MT_ADDITION_NOTE,
  "rjm-mt-multiplication": RJ_MA_MT_MULTIPLICATION_NOTE,
  "rjm-mt-transpose": RJ_MA_MT_TRANSPOSE_NOTE,
};

export const RJ_MA_MT_SLUGS = Object.keys(RJ_MA_MT_NOTES);
