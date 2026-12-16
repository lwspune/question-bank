import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_SJ_JUSTICE_NOTE } from "./justice";

export { AIS9_SSJUSTICE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-social-science/society-and-social-justice/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-sj-` here and `ais9sj-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/society-and-social-justice.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SSJUSTICE_NOTES: Record<string, SubtopicNote> = {
  "ais9-sj-justice": AIS9_SJ_JUSTICE_NOTE,
};

export const AIS9_SSJUSTICE_SLUGS = Object.keys(AIS9_SSJUSTICE_NOTES);
