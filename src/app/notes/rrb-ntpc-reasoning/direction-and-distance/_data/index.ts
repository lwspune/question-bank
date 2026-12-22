import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_DD_START_NOTE } from "./start";
import { RRB_DD_SPIRAL_NOTE } from "./spiral";

export { RRB_DIRECTION_AND_DISTANCE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/direction-and-distance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-dd-` here and `rrbdd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/direction-and-distance.ts). Order matches `subtopicOrder`.
 */
export const RRB_DIRECTION_AND_DISTANCE_NOTES: Record<string, SubtopicNote> = {
  "rrb-dd-start": RRB_DD_START_NOTE,
  "rrb-dd-spiral": RRB_DD_SPIRAL_NOTE,
};

export const RRB_DIRECTION_AND_DISTANCE_SLUGS = Object.keys(RRB_DIRECTION_AND_DISTANCE_NOTES);
