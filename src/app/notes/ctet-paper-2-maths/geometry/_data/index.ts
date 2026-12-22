import type { SubtopicNote } from "@/app/notes/_types";
import { C2_MA_GE_BASIC_NOTE } from "./basic";
import { C2_MA_GE_SHAPES_NOTE } from "./shapes";
import { C2_MA_GE_SYMMETRY_NOTE } from "./symmetry";
import { C2_MA_GE_CONSTRUCTION_NOTE } from "./construction";

export { C2_MA_GE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-maths/geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2m-ge-` here and `c2mge-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_MA_GE_NOTES: Record<string, SubtopicNote> = {
  "c2m-ge-basic": C2_MA_GE_BASIC_NOTE,
  "c2m-ge-shapes": C2_MA_GE_SHAPES_NOTE,
  "c2m-ge-symmetry": C2_MA_GE_SYMMETRY_NOTE,
  "c2m-ge-construction": C2_MA_GE_CONSTRUCTION_NOTE,
};

export const C2_MA_GE_SLUGS = Object.keys(C2_MA_GE_NOTES);
