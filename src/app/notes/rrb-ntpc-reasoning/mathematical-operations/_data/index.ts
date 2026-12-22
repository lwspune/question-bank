import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_RMO_SUBST_NOTE } from "./subst";
import { RRB_RMO_SETS_NOTE } from "./sets";

export { RRB_MATHEMATICAL_OPERATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/mathematical-operations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-rmo-` here and `rrbrmo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/mathematical-operations.ts). Order matches `subtopicOrder`.
 */
export const RRB_MATHEMATICAL_OPERATIONS_NOTES: Record<string, SubtopicNote> = {
  "rrb-rmo-subst": RRB_RMO_SUBST_NOTE,
  "rrb-rmo-sets": RRB_RMO_SETS_NOTE,
};

export const RRB_MATHEMATICAL_OPERATIONS_SLUGS = Object.keys(RRB_MATHEMATICAL_OPERATIONS_NOTES);
