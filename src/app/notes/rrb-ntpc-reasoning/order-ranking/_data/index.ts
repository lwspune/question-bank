import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_ROR_ROWS_NOTE } from "./rows";
import { RRB_ROR_FLOORS_NOTE } from "./floors";
import { RRB_ROR_DAYS_NOTE } from "./days";
import { RRB_ROR_CIRCLE_NOTE } from "./circle";

export { RRB_ORDER_RANKING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/order-ranking/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ror-` here and `rrbror-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/order-ranking.ts). Order matches `subtopicOrder`.
 */
export const RRB_ORDER_RANKING_NOTES: Record<string, SubtopicNote> = {
  "rrb-ror-rows": RRB_ROR_ROWS_NOTE,
  "rrb-ror-floors": RRB_ROR_FLOORS_NOTE,
  "rrb-ror-days": RRB_ROR_DAYS_NOTE,
  "rrb-ror-circle": RRB_ROR_CIRCLE_NOTE,
};

export const RRB_ORDER_RANKING_SLUGS = Object.keys(RRB_ORDER_RANKING_NOTES);
