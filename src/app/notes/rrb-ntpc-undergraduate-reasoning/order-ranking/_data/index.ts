import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_ROR_RANKS_NOTE } from "./ranks";
import { RRU_ROR_LINEAR_NOTE } from "./linear";
import { RRU_ROR_BOXES_NOTE } from "./boxes";
import { RRU_ROR_CIRCULAR_NOTE } from "./circular";

export { RRU_ORDER_RANKING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/order-ranking/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-ror-` here and `rruror-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/order-ranking.ts). Order matches `subtopicOrder`.
 */
export const RRU_ORDER_RANKING_NOTES: Record<string, SubtopicNote> = {
  "rru-ror-ranks": RRU_ROR_RANKS_NOTE,
  "rru-ror-linear": RRU_ROR_LINEAR_NOTE,
  "rru-ror-boxes": RRU_ROR_BOXES_NOTE,
  "rru-ror-circular": RRU_ROR_CIRCULAR_NOTE,
};

export const RRU_ORDER_RANKING_SLUGS = Object.keys(RRU_ORDER_RANKING_NOTES);
