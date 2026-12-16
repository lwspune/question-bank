import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_TR_ANGLES_NOTE } from "./angles";
import { AIS9_TR_PYTHAGORAS_NOTE } from "./pythagoras";

export { AIS9_MBTRIANGLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-tr-` here and `ais9tr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/triangles.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MBTRIANGLES_NOTES: Record<string, SubtopicNote> = {
  "ais9-tr-angles": AIS9_TR_ANGLES_NOTE,
  "ais9-tr-pythagoras": AIS9_TR_PYTHAGORAS_NOTE,
};

export const AIS9_MBTRIANGLES_SLUGS = Object.keys(AIS9_MBTRIANGLES_NOTES);
