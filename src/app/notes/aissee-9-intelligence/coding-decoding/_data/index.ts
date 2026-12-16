import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_CD_CODES_NOTE } from "./codes";

export { AIS9_INCODING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/coding-decoding/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-cd-` here and `ais9cd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/coding-decoding.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INCODING_NOTES: Record<string, SubtopicNote> = {
  "ais9-cd-codes": AIS9_CD_CODES_NOTE,
};

export const AIS9_INCODING_SLUGS = Object.keys(AIS9_INCODING_NOTES);
