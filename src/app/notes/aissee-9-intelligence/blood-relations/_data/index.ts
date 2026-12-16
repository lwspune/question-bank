import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_BL_FAMILY_NOTE } from "./family";

export { AIS9_INBLOOD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/blood-relations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-bl-` here and `ais9bl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/blood-relations.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INBLOOD_NOTES: Record<string, SubtopicNote> = {
  "ais9-bl-family": AIS9_BL_FAMILY_NOTE,
};

export const AIS9_INBLOOD_SLUGS = Object.keys(AIS9_INBLOOD_NOTES);
