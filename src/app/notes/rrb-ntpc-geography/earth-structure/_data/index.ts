import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_GES_STRUCTURE_NOTE } from "./structure";

export { RRB_EARTH_STRUCTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-geography/earth-structure/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ges-` here and `rrbges-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/earth-structure.ts). Order matches `subtopicOrder`.
 */
export const RRB_EARTH_STRUCTURE_NOTES: Record<string, SubtopicNote> = {
  "rrb-ges-structure": RRB_GES_STRUCTURE_NOTE,
};

export const RRB_EARTH_STRUCTURE_SLUGS = Object.keys(RRB_EARTH_STRUCTURE_NOTES);
