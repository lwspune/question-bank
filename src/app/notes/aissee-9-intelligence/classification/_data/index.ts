import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_CL_NUMBERS_NOTE } from "./numbers";
import { AIS9_CL_LETTERS_NOTE } from "./letters";

export { AIS9_INCLASSIFY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/classification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-cl-` here and `ais9cl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/classification.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INCLASSIFY_NOTES: Record<string, SubtopicNote> = {
  "ais9-cl-numbers": AIS9_CL_NUMBERS_NOTE,
  "ais9-cl-letters": AIS9_CL_LETTERS_NOTE,
};

export const AIS9_INCLASSIFY_SLUGS = Object.keys(AIS9_INCLASSIFY_NOTES);
