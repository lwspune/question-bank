import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_MT_ORDER_NOTE } from "./order";
import { UP_MA_MT_EQUALITY_NOTE } from "./equality";
import { UP_MA_MT_ADDITION_NOTE } from "./addition";
import { UP_MA_MT_MULTIPLICATION_NOTE } from "./multiplication";
import { UP_MA_MT_TRANSPOSE_NOTE } from "./transpose";
import { UP_MA_MT_SYMMETRIC_NOTE } from "./symmetric";
import { UP_MA_MT_ELEMENTARY_NOTE } from "./elementary";

export { UP_MA_MT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/matrices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-mt-` here and `upmmt-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_MT_NOTES: Record<string, SubtopicNote> = {
  "upm-mt-order": UP_MA_MT_ORDER_NOTE,
  "upm-mt-equality": UP_MA_MT_EQUALITY_NOTE,
  "upm-mt-addition": UP_MA_MT_ADDITION_NOTE,
  "upm-mt-multiplication": UP_MA_MT_MULTIPLICATION_NOTE,
  "upm-mt-transpose": UP_MA_MT_TRANSPOSE_NOTE,
  "upm-mt-symmetric": UP_MA_MT_SYMMETRIC_NOTE,
  "upm-mt-elementary": UP_MA_MT_ELEMENTARY_NOTE,
};

export const UP_MA_MT_SLUGS = Object.keys(UP_MA_MT_NOTES);
