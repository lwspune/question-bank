import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_NO_MIRROR_NOTE } from "./mirror";
import { AIS9_NO_CUBES_NOTE } from "./cubes";

export { AIS9_INNONVERBAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/non-verbal-reasoning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-no-` here and `ais9no-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/non-verbal-reasoning.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INNONVERBAL_NOTES: Record<string, SubtopicNote> = {
  "ais9-no-mirror": AIS9_NO_MIRROR_NOTE,
  "ais9-no-cubes": AIS9_NO_CUBES_NOTE,
};

export const AIS9_INNONVERBAL_SLUGS = Object.keys(AIS9_INNONVERBAL_NOTES);
