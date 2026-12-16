import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_RN_PROPERTIES_NOTE } from "./properties";
import { AIS9_RN_OPERATIONS_NOTE } from "./operations";

export { AIS9_MARATIONALNUMBERS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/rational-numbers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-rn-` here and `ais9rn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/rational-numbers.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MARATIONALNUMBERS_NOTES: Record<string, SubtopicNote> = {
  "ais9-rn-properties": AIS9_RN_PROPERTIES_NOTE,
  "ais9-rn-operations": AIS9_RN_OPERATIONS_NOTE,
};

export const AIS9_MARATIONALNUMBERS_SLUGS = Object.keys(AIS9_MARATIONALNUMBERS_NOTES);
