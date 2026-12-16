import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_CD_CODES_NOTE } from "./codes";

export { AIS6_CODING_DECODING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-intelligence/coding-decoding/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-cd-` here and `ais6cd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/coding-decoding.ts). Order matches `subtopicOrder`.
 */
export const AIS6_CODING_DECODING_NOTES: Record<string, SubtopicNote> = {
  "ais6-cd-codes": AIS6_CD_CODES_NOTE,
};

export const AIS6_CODING_DECODING_SLUGS = Object.keys(AIS6_CODING_DECODING_NOTES);
