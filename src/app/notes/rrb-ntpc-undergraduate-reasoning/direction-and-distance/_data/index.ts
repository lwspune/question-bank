import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_DD_START_NOTE } from "./start";
import { RRU_DD_MIXED_NOTE } from "./mixed";

export { RRU_DIRECTION_AND_DISTANCE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/direction-and-distance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-dd-` here and `rrudd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/direction-and-distance.ts). Order matches `subtopicOrder`.
 */
export const RRU_DIRECTION_AND_DISTANCE_NOTES: Record<string, SubtopicNote> = {
  "rru-dd-start": RRU_DD_START_NOTE,
  "rru-dd-mixed": RRU_DD_MIXED_NOTE,
};

export const RRU_DIRECTION_AND_DISTANCE_SLUGS = Object.keys(RRU_DIRECTION_AND_DISTANCE_NOTES);
