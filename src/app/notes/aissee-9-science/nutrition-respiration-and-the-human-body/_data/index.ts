import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_NU_BODY_NOTE } from "./body";

export { AIS9_SCNUTRITION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/nutrition-respiration-and-the-human-body/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-nu-` here and `ais9nu-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/nutrition-respiration-and-the-human-body.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCNUTRITION_NOTES: Record<string, SubtopicNote> = {
  "ais9-nu-body": AIS9_NU_BODY_NOTE,
};

export const AIS9_SCNUTRITION_SLUGS = Object.keys(AIS9_SCNUTRITION_NOTES);
