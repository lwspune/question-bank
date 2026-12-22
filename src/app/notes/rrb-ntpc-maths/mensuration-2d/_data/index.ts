import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_M2_POLYGONS_NOTE } from "./polygons";
import { RRB_M2_CIRCLES_NOTE } from "./circles";

export { RRB_MENSURATION_2D_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/mensuration-2d/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-m2-` here and `rrbm2-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/mensuration-2d.ts). Order matches `subtopicOrder`.
 */
export const RRB_MENSURATION_2D_NOTES: Record<string, SubtopicNote> = {
  "rrb-m2-polygons": RRB_M2_POLYGONS_NOTE,
  "rrb-m2-circles": RRB_M2_CIRCLES_NOTE,
};

export const RRB_MENSURATION_2D_SLUGS = Object.keys(RRB_MENSURATION_2D_NOTES);
