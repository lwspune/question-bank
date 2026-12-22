import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_SSP_RULES_NOTE } from "./rules";
import { CHSL_SSP_YEARS_NOTE } from "./years";
import { CHSL_SSP_PEOPLE_NOTE } from "./people";

export { CHSL_SPORTS_AND_GAMES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-static-gk/sports-and-games/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ssp-` here and `chslssp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/sports-and-games.ts). Order matches `subtopicOrder`.
 */
export const CHSL_SPORTS_AND_GAMES_NOTES: Record<string, SubtopicNote> = {
  "chsl-ssp-rules": CHSL_SSP_RULES_NOTE,
  "chsl-ssp-years": CHSL_SSP_YEARS_NOTE,
  "chsl-ssp-people": CHSL_SSP_PEOPLE_NOTE,
};

export const CHSL_SPORTS_AND_GAMES_SLUGS = Object.keys(CHSL_SPORTS_AND_GAMES_NOTES);
