import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_VS_MR_ROTATIONS_NOTE } from "./rotations";
import { UCEED_VS_MR_MIRRORS_NOTE } from "./mirrors";
import { UCEED_VS_MR_SOLIDS_NOTE } from "./solids";
import { UCEED_VS_MR_VIEWS_NOTE } from "./views";
import { UCEED_VS_MR_SURFACES_NOTE } from "./surfaces";
import { UCEED_VS_MR_CUTTING_NOTE } from "./cutting";

export { UCEED_VS_MR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-visualization/mental-rotation-and-views/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ucv-mr-` here and `ucvmr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/visualization-and-spatial-reasoning/mental-rotation-and-views.ts). Order matches `subtopicOrder`.
 */
export const UCEED_VS_MR_NOTES: Record<string, SubtopicNote> = {
  "ucv-mr-rotations": UCEED_VS_MR_ROTATIONS_NOTE,
  "ucv-mr-mirrors": UCEED_VS_MR_MIRRORS_NOTE,
  "ucv-mr-solids": UCEED_VS_MR_SOLIDS_NOTE,
  "ucv-mr-views": UCEED_VS_MR_VIEWS_NOTE,
  "ucv-mr-surfaces": UCEED_VS_MR_SURFACES_NOTE,
  "ucv-mr-cutting": UCEED_VS_MR_CUTTING_NOTE,
};

export const UCEED_VS_MR_SLUGS = Object.keys(UCEED_VS_MR_NOTES);
