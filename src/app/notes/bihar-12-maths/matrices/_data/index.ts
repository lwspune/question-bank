import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_MT_TYPES_NOTE } from "./types";
import { BH_MA_MT_EQUALITY_NOTE } from "./equality";
import { BH_MA_MT_ADDITION_NOTE } from "./addition";
import { BH_MA_MT_MULTIPLICATION_NOTE } from "./multiplication";
import { BH_MA_MT_TRANSPOSE_NOTE } from "./transpose";

export { BH_MA_MT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/matrices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-mt-` here and `bhmmt-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_MT_NOTES: Record<string, SubtopicNote> = {
  "bhm-mt-types": BH_MA_MT_TYPES_NOTE,
  "bhm-mt-equality": BH_MA_MT_EQUALITY_NOTE,
  "bhm-mt-addition": BH_MA_MT_ADDITION_NOTE,
  "bhm-mt-multiplication": BH_MA_MT_MULTIPLICATION_NOTE,
  "bhm-mt-transpose": BH_MA_MT_TRANSPOSE_NOTE,
};

export const BH_MA_MT_SLUGS = Object.keys(BH_MA_MT_NOTES);
