import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_EN_RESOURCES_NOTE } from "./resources";

export { AIS6_ENVIRONMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-gk/environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-en-` here and `ais6en-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/environment.ts). Order matches `subtopicOrder`.
 */
export const AIS6_ENVIRONMENT_NOTES: Record<string, SubtopicNote> = {
  "ais6-en-resources": AIS6_EN_RESOURCES_NOTE,
};

export const AIS6_ENVIRONMENT_SLUGS = Object.keys(AIS6_ENVIRONMENT_NOTES);
