import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_HD_SIGHT_NOTE } from "./sight";

export { RRB_HEIGHTS_DISTANCES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/heights-distances/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-hd-` here and `rrbhd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/heights-distances.ts). Order matches `subtopicOrder`.
 */
export const RRB_HEIGHTS_DISTANCES_NOTES: Record<string, SubtopicNote> = {
  "rrb-hd-sight": RRB_HD_SIGHT_NOTE,
};

export const RRB_HEIGHTS_DISTANCES_SLUGS = Object.keys(RRB_HEIGHTS_DISTANCES_NOTES);
