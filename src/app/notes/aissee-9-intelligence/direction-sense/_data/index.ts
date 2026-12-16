import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_DI_PATHS_NOTE } from "./paths";

export { AIS9_INDIRECTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/direction-sense/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-di-` here and `ais9di-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/direction-sense.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INDIRECTION_NOTES: Record<string, SubtopicNote> = {
  "ais9-di-paths": AIS9_DI_PATHS_NOTE,
};

export const AIS9_INDIRECTION_SLUGS = Object.keys(AIS9_INDIRECTION_NOTES);
