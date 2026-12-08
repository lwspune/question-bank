import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_QP_SHAPES_NOTE } from "./shapes";

export { RMS9_QUADS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/understanding-quadrilaterals-and-polygons/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-qp-` here and `rms9qp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/understanding-quadrilaterals-and-polygons.ts). Order matches `subtopicOrder`.
 */
export const RMS9_QUADS_NOTES: Record<string, SubtopicNote> = {
  "rms9-qp-shapes": RMS9_QP_SHAPES_NOTE,
};

export const RMS9_QUADS_SLUGS = Object.keys(RMS9_QUADS_NOTES);
