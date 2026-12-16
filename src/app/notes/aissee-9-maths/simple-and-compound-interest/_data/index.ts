import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_SI_SIMPLE_NOTE } from "./simple";
import { AIS9_SI_COMPOUND_NOTE } from "./compound";

export { AIS9_MBINTEREST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/simple-and-compound-interest/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-si-` here and `ais9si-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/simple-and-compound-interest.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MBINTEREST_NOTES: Record<string, SubtopicNote> = {
  "ais9-si-simple": AIS9_SI_SIMPLE_NOTE,
  "ais9-si-compound": AIS9_SI_COMPOUND_NOTE,
};

export const AIS9_MBINTEREST_SLUGS = Object.keys(AIS9_MBINTEREST_NOTES);
