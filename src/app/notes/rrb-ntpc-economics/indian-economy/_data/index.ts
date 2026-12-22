import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_XIE_PLANNING_NOTE } from "./planning";
import { RRB_XIE_TRADE_NOTE } from "./trade";

export { RRB_INDIAN_ECONOMY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-economics/indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-xie-` here and `rrbxie-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/indian-economy.ts). Order matches `subtopicOrder`.
 */
export const RRB_INDIAN_ECONOMY_NOTES: Record<string, SubtopicNote> = {
  "rrb-xie-planning": RRB_XIE_PLANNING_NOTE,
  "rrb-xie-trade": RRB_XIE_TRADE_NOTE,
};

export const RRB_INDIAN_ECONOMY_SLUGS = Object.keys(RRB_INDIAN_ECONOMY_NOTES);
