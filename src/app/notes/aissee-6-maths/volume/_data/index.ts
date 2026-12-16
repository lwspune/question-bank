import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_VL_CUBES_NOTE } from "./cubes";

export { AIS6_VOLUME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/volume/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-vl-` here and `ais6vl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/volume.ts). Order matches `subtopicOrder`.
 */
export const AIS6_VOLUME_NOTES: Record<string, SubtopicNote> = {
  "ais6-vl-cubes": AIS6_VL_CUBES_NOTE,
};

export const AIS6_VOLUME_SLUGS = Object.keys(AIS6_VOLUME_NOTES);
