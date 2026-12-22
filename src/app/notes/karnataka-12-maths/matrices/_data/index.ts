import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_MT_TYPES_NOTE } from "./types";
import { KA_MA_MT_ADDITION_NOTE } from "./addition";
import { KA_MA_MT_TRANSPOSE_NOTE } from "./transpose";
import { KA_MA_MT_SYMMETRIC_NOTE } from "./symmetric";

export { KA_MA_MT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/matrices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-mt-` here and `kammt-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_MT_NOTES: Record<string, SubtopicNote> = {
  "kam-mt-types": KA_MA_MT_TYPES_NOTE,
  "kam-mt-addition": KA_MA_MT_ADDITION_NOTE,
  "kam-mt-transpose": KA_MA_MT_TRANSPOSE_NOTE,
  "kam-mt-symmetric": KA_MA_MT_SYMMETRIC_NOTE,
};

export const KA_MA_MT_SLUGS = Object.keys(KA_MA_MT_NOTES);
