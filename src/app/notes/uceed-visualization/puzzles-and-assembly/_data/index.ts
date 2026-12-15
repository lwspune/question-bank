import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_VS_PA_ASSEMBLY_NOTE } from "./assembly";
import { UCEED_VS_PA_FIGURES_NOTE } from "./figures";
import { UCEED_VS_PA_SOLIDS_NOTE } from "./solids";
import { UCEED_VS_PA_TILING_NOTE } from "./tiling";

export { UCEED_VS_PA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-visualization/puzzles-and-assembly/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ucv-pa-` here and `ucvpa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/visualization-and-spatial-reasoning/puzzles-and-assembly.ts). Order matches `subtopicOrder`.
 */
export const UCEED_VS_PA_NOTES: Record<string, SubtopicNote> = {
  "ucv-pa-assembly": UCEED_VS_PA_ASSEMBLY_NOTE,
  "ucv-pa-figures": UCEED_VS_PA_FIGURES_NOTE,
  "ucv-pa-solids": UCEED_VS_PA_SOLIDS_NOTE,
  "ucv-pa-tiling": UCEED_VS_PA_TILING_NOTE,
};

export const UCEED_VS_PA_SLUGS = Object.keys(UCEED_VS_PA_NOTES);
