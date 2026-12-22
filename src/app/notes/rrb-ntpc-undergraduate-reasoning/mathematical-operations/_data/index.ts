import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_RMO_SUBST_NOTE } from "./subst";
import { RRU_RMO_SWAPS_NOTE } from "./swaps";

export { RRU_MATHEMATICAL_OPERATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/mathematical-operations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-rmo-` here and `rrurmo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/mathematical-operations.ts). Order matches `subtopicOrder`.
 */
export const RRU_MATHEMATICAL_OPERATIONS_NOTES: Record<string, SubtopicNote> = {
  "rru-rmo-subst": RRU_RMO_SUBST_NOTE,
  "rru-rmo-swaps": RRU_RMO_SWAPS_NOTE,
};

export const RRU_MATHEMATICAL_OPERATIONS_SLUGS = Object.keys(RRU_MATHEMATICAL_OPERATIONS_NOTES);
