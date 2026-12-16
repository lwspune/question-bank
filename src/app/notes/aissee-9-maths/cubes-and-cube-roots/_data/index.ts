import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_CU_CUBES_NOTE } from "./cubes";
import { AIS9_CU_ROOTS_NOTE } from "./roots";

export { AIS9_MBCUBES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/cubes-and-cube-roots/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-cu-` here and `ais9cu-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/cubes-and-cube-roots.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MBCUBES_NOTES: Record<string, SubtopicNote> = {
  "ais9-cu-cubes": AIS9_CU_CUBES_NOTE,
  "ais9-cu-roots": AIS9_CU_ROOTS_NOTE,
};

export const AIS9_MBCUBES_SLUGS = Object.keys(AIS9_MBCUBES_NOTES);
