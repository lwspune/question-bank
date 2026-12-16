import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_LI_TYPES_NOTE } from "./types";
import { AIS6_LI_PAIRS_NOTE } from "./pairs";
import { AIS6_LI_STRAIGHT_NOTE } from "./straight";

export { AIS6_ANGLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/lines-and-angles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-li-` here and `ais6li-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/lines-and-angles.ts). Order matches `subtopicOrder`.
 */
export const AIS6_ANGLES_NOTES: Record<string, SubtopicNote> = {
  "ais6-li-types": AIS6_LI_TYPES_NOTE,
  "ais6-li-pairs": AIS6_LI_PAIRS_NOTE,
  "ais6-li-straight": AIS6_LI_STRAIGHT_NOTE,
};

export const AIS6_ANGLES_SLUGS = Object.keys(AIS6_ANGLES_NOTES);
