import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_MT_TYPES_NOTE } from "./types";
import { MP_MA_MT_EQUALITY_NOTE } from "./equality";
import { MP_MA_MT_ADDITION_NOTE } from "./addition";
import { MP_MA_MT_MULTIPLICATION_NOTE } from "./multiplication";
import { MP_MA_MT_TRANSPOSE_NOTE } from "./transpose";
import { MP_MA_MT_SYMMETRIC_NOTE } from "./symmetric";
import { MP_MA_MT_INVERSE_NOTE } from "./inverse";

export { MP_MA_MT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/matrices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-mt-` here and `mpmmt-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_MT_NOTES: Record<string, SubtopicNote> = {
  "mpm-mt-types": MP_MA_MT_TYPES_NOTE,
  "mpm-mt-equality": MP_MA_MT_EQUALITY_NOTE,
  "mpm-mt-addition": MP_MA_MT_ADDITION_NOTE,
  "mpm-mt-multiplication": MP_MA_MT_MULTIPLICATION_NOTE,
  "mpm-mt-transpose": MP_MA_MT_TRANSPOSE_NOTE,
  "mpm-mt-symmetric": MP_MA_MT_SYMMETRIC_NOTE,
  "mpm-mt-inverse": MP_MA_MT_INVERSE_NOTE,
};

export const MP_MA_MT_SLUGS = Object.keys(MP_MA_MT_NOTES);
