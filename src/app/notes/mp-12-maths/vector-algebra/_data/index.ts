import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_VA_TYPES_NOTE } from "./types";
import { MP_MA_VA_ADDITION_NOTE } from "./addition";
import { MP_MA_VA_COMPONENTS_NOTE } from "./components";
import { MP_MA_VA_DOT_NOTE } from "./dot";
import { MP_MA_VA_CROSS_NOTE } from "./cross";

export { MP_MA_VA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/vector-algebra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-va-` here and `mpmva-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_VA_NOTES: Record<string, SubtopicNote> = {
  "mpm-va-types": MP_MA_VA_TYPES_NOTE,
  "mpm-va-addition": MP_MA_VA_ADDITION_NOTE,
  "mpm-va-components": MP_MA_VA_COMPONENTS_NOTE,
  "mpm-va-dot": MP_MA_VA_DOT_NOTE,
  "mpm-va-cross": MP_MA_VA_CROSS_NOTE,
};

export const MP_MA_VA_SLUGS = Object.keys(MP_MA_VA_NOTES);
