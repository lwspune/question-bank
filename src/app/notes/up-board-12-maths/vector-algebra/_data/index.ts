import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_VA_TYPES_NOTE } from "./types";
import { UP_MA_VA_ADDITION_NOTE } from "./addition";
import { UP_MA_VA_COMPONENTS_NOTE } from "./components";
import { UP_MA_VA_SECTION_NOTE } from "./section";
import { UP_MA_VA_DOT_NOTE } from "./dot";
import { UP_MA_VA_CROSS_NOTE } from "./cross";
import { UP_MA_VA_TRIPLE_NOTE } from "./triple";

export { UP_MA_VA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/vector-algebra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-va-` here and `upmva-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_VA_NOTES: Record<string, SubtopicNote> = {
  "upm-va-types": UP_MA_VA_TYPES_NOTE,
  "upm-va-addition": UP_MA_VA_ADDITION_NOTE,
  "upm-va-components": UP_MA_VA_COMPONENTS_NOTE,
  "upm-va-section": UP_MA_VA_SECTION_NOTE,
  "upm-va-dot": UP_MA_VA_DOT_NOTE,
  "upm-va-cross": UP_MA_VA_CROSS_NOTE,
  "upm-va-triple": UP_MA_VA_TRIPLE_NOTE,
};

export const UP_MA_VA_SLUGS = Object.keys(UP_MA_VA_NOTES);
