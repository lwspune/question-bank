import type { SubtopicNote } from "@/app/notes/_types";
import { BITR_CD_CODES_NOTE } from "./codes";

export { BITR_CD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-reasoning/coding-and-decoding/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitr-cd-` here, `bitrcd-` on concepts.
 */
export const BITR_CD_NOTES: Record<string, SubtopicNote> = {
  "bitr-cd-codes": BITR_CD_CODES_NOTE,
};

export const BITR_CD_SLUGS = Object.keys(BITR_CD_NOTES);
