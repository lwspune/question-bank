import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_SSP_SPORTS_NOTE } from "./sports";

export { RRU_SPORTS_AND_GAMES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-static-gk/sports-and-games/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-ssp-` here and `rrussp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/sports-and-games.ts). Order matches `subtopicOrder`.
 */
export const RRU_SPORTS_AND_GAMES_NOTES: Record<string, SubtopicNote> = {
  "rru-ssp-sports": RRU_SSP_SPORTS_NOTE,
};

export const RRU_SPORTS_AND_GAMES_SLUGS = Object.keys(RRU_SPORTS_AND_GAMES_NOTES);
