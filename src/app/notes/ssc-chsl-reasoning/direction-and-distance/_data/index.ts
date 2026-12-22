import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_DD_TURNS_NOTE } from "./turns";
import { CHSL_DD_POSITION_NOTE } from "./position";

export { CHSL_DIRECTION_AND_DISTANCE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/direction-and-distance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-dd-` here and `chsldd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/direction-and-distance.ts). Order matches `subtopicOrder`.
 */
export const CHSL_DIRECTION_AND_DISTANCE_NOTES: Record<string, SubtopicNote> = {
  "chsl-dd-turns": CHSL_DD_TURNS_NOTE,
  "chsl-dd-position": CHSL_DD_POSITION_NOTE,
};

export const CHSL_DIRECTION_AND_DISTANCE_SLUGS = Object.keys(CHSL_DIRECTION_AND_DISTANCE_NOTES);
