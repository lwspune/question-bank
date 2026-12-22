import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_GWH_CONTINENTS_NOTE } from "./continents";
import { RRU_GWH_REGIONS_NOTE } from "./regions";
import { RRU_GWH_DENSITY_NOTE } from "./density";
import { RRU_GWH_TRANSITION_NOTE } from "./transition";

export { RRU_WORLD_HUMAN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-geography/world-human/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-gwh-` here and `rrugwh-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/world-human.ts). Order matches `subtopicOrder`.
 */
export const RRU_WORLD_HUMAN_NOTES: Record<string, SubtopicNote> = {
  "rru-gwh-continents": RRU_GWH_CONTINENTS_NOTE,
  "rru-gwh-regions": RRU_GWH_REGIONS_NOTE,
  "rru-gwh-density": RRU_GWH_DENSITY_NOTE,
  "rru-gwh-transition": RRU_GWH_TRANSITION_NOTE,
};

export const RRU_WORLD_HUMAN_SLUGS = Object.keys(RRU_WORLD_HUMAN_NOTES);
