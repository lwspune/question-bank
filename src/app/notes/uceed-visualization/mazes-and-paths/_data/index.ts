import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_VS_MZ_ROUTES_NOTE } from "./routes";
import { UCEED_VS_MZ_MAZES_NOTE } from "./mazes";

export { UCEED_VS_MZ_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-visualization/mazes-and-paths/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ucv-mz-` here and `ucvmz-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/visualization-and-spatial-reasoning/mazes-and-paths.ts). Order matches `subtopicOrder`.
 */
export const UCEED_VS_MZ_NOTES: Record<string, SubtopicNote> = {
  "ucv-mz-routes": UCEED_VS_MZ_ROUTES_NOTE,
  "ucv-mz-mazes": UCEED_VS_MZ_MAZES_NOTE,
};

export const UCEED_VS_MZ_SLUGS = Object.keys(UCEED_VS_MZ_NOTES);
