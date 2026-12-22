import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_SSP_GAMES_NOTE } from "./games";

export { RRB_SPORTS_AND_GAMES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-static-gk/sports-and-games/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ssp-` here and `rrbssp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/sports-and-games.ts). Order matches `subtopicOrder`.
 */
export const RRB_SPORTS_AND_GAMES_NOTES: Record<string, SubtopicNote> = {
  "rrb-ssp-games": RRB_SSP_GAMES_NOTE,
};

export const RRB_SPORTS_AND_GAMES_SLUGS = Object.keys(RRB_SPORTS_AND_GAMES_NOTES);
