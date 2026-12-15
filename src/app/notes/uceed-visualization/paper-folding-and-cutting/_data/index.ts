import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_VS_PF_NETS_NOTE } from "./nets";
import { UCEED_VS_PF_SHEETS_NOTE } from "./sheets";
import { UCEED_VS_PF_EVERYDAY_NOTE } from "./everyday";

export { UCEED_VS_PF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-visualization/paper-folding-and-cutting/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ucv-pf-` here and `ucvpf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/visualization-and-spatial-reasoning/paper-folding-and-cutting.ts). Order matches `subtopicOrder`.
 */
export const UCEED_VS_PF_NOTES: Record<string, SubtopicNote> = {
  "ucv-pf-nets": UCEED_VS_PF_NETS_NOTE,
  "ucv-pf-sheets": UCEED_VS_PF_SHEETS_NOTE,
  "ucv-pf-everyday": UCEED_VS_PF_EVERYDAY_NOTE,
};

export const UCEED_VS_PF_SLUGS = Object.keys(UCEED_VS_PF_NOTES);
