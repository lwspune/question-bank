import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_VS_PC_SERIES_NOTE } from "./series";
import { UCEED_VS_PC_GRIDS_NOTE } from "./grids";
import { UCEED_VS_PC_COMPLETE_NOTE } from "./complete";
import { UCEED_VS_PC_TILES_NOTE } from "./tiles";

export { UCEED_VS_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-visualization/pattern-and-figure-completion/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ucv-pc-` here and `ucvpc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/visualization-and-spatial-reasoning/pattern-and-figure-completion.ts). Order matches `subtopicOrder`.
 */
export const UCEED_VS_PC_NOTES: Record<string, SubtopicNote> = {
  "ucv-pc-series": UCEED_VS_PC_SERIES_NOTE,
  "ucv-pc-grids": UCEED_VS_PC_GRIDS_NOTE,
  "ucv-pc-complete": UCEED_VS_PC_COMPLETE_NOTE,
  "ucv-pc-tiles": UCEED_VS_PC_TILES_NOTE,
};

export const UCEED_VS_PC_SLUGS = Object.keys(UCEED_VS_PC_NOTES);
