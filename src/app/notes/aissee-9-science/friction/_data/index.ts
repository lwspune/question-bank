import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_FR_KINDS_NOTE } from "./kinds";

export { AIS9_SCFRICTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/friction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-fr-` here and `ais9fr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/friction.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCFRICTION_NOTES: Record<string, SubtopicNote> = {
  "ais9-fr-kinds": AIS9_FR_KINDS_NOTE,
};

export const AIS9_SCFRICTION_SLUGS = Object.keys(AIS9_SCFRICTION_NOTES);
