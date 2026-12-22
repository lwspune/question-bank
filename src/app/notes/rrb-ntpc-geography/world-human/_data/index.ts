import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_GWH_REGIONS_NOTE } from "./regions";

export { RRB_WORLD_HUMAN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-geography/world-human/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-gwh-` here and `rrbgwh-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/world-human.ts). Order matches `subtopicOrder`.
 */
export const RRB_WORLD_HUMAN_NOTES: Record<string, SubtopicNote> = {
  "rrb-gwh-regions": RRB_GWH_REGIONS_NOTE,
};

export const RRB_WORLD_HUMAN_SLUGS = Object.keys(RRB_WORLD_HUMAN_NOTES);
