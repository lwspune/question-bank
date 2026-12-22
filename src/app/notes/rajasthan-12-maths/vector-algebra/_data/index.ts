import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_VA_TYPES_NOTE } from "./types";
import { RJ_MA_VA_ADDITION_NOTE } from "./addition";
import { RJ_MA_VA_COMPONENTS_NOTE } from "./components";
import { RJ_MA_VA_DOT_NOTE } from "./dot";
import { RJ_MA_VA_CROSS_NOTE } from "./cross";
import { RJ_MA_VA_TRIPLE_NOTE } from "./triple";

export { RJ_MA_VA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/vector-algebra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-va-` here and `rjmva-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_VA_NOTES: Record<string, SubtopicNote> = {
  "rjm-va-types": RJ_MA_VA_TYPES_NOTE,
  "rjm-va-addition": RJ_MA_VA_ADDITION_NOTE,
  "rjm-va-components": RJ_MA_VA_COMPONENTS_NOTE,
  "rjm-va-dot": RJ_MA_VA_DOT_NOTE,
  "rjm-va-cross": RJ_MA_VA_CROSS_NOTE,
  "rjm-va-triple": RJ_MA_VA_TRIPLE_NOTE,
};

export const RJ_MA_VA_SLUGS = Object.keys(RJ_MA_VA_NOTES);
