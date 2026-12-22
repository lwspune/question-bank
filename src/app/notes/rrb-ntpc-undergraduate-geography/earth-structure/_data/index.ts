import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_GES_INTERIOR_NOTE } from "./interior";
import { RRU_GES_LANDFORMS_NOTE } from "./landforms";

export { RRU_EARTH_STRUCTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-geography/earth-structure/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-ges-` here and `rruges-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/earth-structure.ts). Order matches `subtopicOrder`.
 */
export const RRU_EARTH_STRUCTURE_NOTES: Record<string, SubtopicNote> = {
  "rru-ges-interior": RRU_GES_INTERIOR_NOTE,
  "rru-ges-landforms": RRU_GES_LANDFORMS_NOTE,
};

export const RRU_EARTH_STRUCTURE_SLUGS = Object.keys(RRU_EARTH_STRUCTURE_NOTES);
