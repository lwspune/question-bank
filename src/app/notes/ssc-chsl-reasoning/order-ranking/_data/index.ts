import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_ROR_RANKS_NOTE } from "./ranks";
import { CHSL_ROR_SEATING_NOTE } from "./seating";
import { CHSL_ROR_PUZZLES_NOTE } from "./puzzles";

export { CHSL_ORDER_RANKING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/order-ranking/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ror-` here and `chslror-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/order-ranking.ts). Order matches `subtopicOrder`.
 */
export const CHSL_ORDER_RANKING_NOTES: Record<string, SubtopicNote> = {
  "chsl-ror-ranks": CHSL_ROR_RANKS_NOTE,
  "chsl-ror-seating": CHSL_ROR_SEATING_NOTE,
  "chsl-ror-puzzles": CHSL_ROR_PUZZLES_NOTE,
};

export const CHSL_ORDER_RANKING_SLUGS = Object.keys(CHSL_ORDER_RANKING_NOTES);
