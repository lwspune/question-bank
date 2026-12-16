import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_SP_SPEED_NOTE } from "./speed";

export { AIS6_SPEED_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/speed-distance-and-time/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-sp-` here and `ais6sp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/speed-distance-and-time.ts). Order matches `subtopicOrder`.
 */
export const AIS6_SPEED_NOTES: Record<string, SubtopicNote> = {
  "ais6-sp-speed": AIS6_SP_SPEED_NOTE,
};

export const AIS6_SPEED_SLUGS = Object.keys(AIS6_SPEED_NOTES);
