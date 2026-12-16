import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_SP_SPEED_NOTE } from "./speed";

export { AIS9_MCSPEED_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/speed-distance-and-time/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-sp-` here and `ais9sp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/speed-distance-and-time.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MCSPEED_NOTES: Record<string, SubtopicNote> = {
  "ais9-sp-speed": AIS9_SP_SPEED_NOTE,
};

export const AIS9_MCSPEED_SLUGS = Object.keys(AIS9_MCSPEED_NOTES);
