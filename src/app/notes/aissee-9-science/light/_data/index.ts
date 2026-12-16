import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_LI_REFLECTION_NOTE } from "./reflection";

export { AIS9_SCLIGHT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/light/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-li-` here and `ais9li-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/light.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCLIGHT_NOTES: Record<string, SubtopicNote> = {
  "ais9-li-reflection": AIS9_LI_REFLECTION_NOTE,
};

export const AIS9_SCLIGHT_SLUGS = Object.keys(AIS9_SCLIGHT_NOTES);
