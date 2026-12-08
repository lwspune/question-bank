import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_DS_TURNS_NOTE } from "./turns";
import { RMS6_DS_POSITION_NOTE } from "./position";

export { RMS6_DIRECTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/direction-sense/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-ds-` here and `rms6ds-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/direction-sense.ts). Order matches `subtopicOrder`.
 */
export const RMS6_DIRECTION_NOTES: Record<string, SubtopicNote> = {
  "rms6-ds-turns": RMS6_DS_TURNS_NOTE,
  "rms6-ds-position": RMS6_DS_POSITION_NOTE,
};

export const RMS6_DIRECTION_SLUGS = Object.keys(RMS6_DIRECTION_NOTES);
