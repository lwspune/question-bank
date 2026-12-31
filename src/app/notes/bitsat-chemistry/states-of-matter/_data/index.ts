import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_SM_GASES_NOTE } from "./gases";

export { BITC_SM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/states-of-matter/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-sm-` here, `bitcsm-` on concepts.
 */
export const BITC_SM_NOTES: Record<string, SubtopicNote> = {
  "bitc-sm-gases": BITC_SM_GASES_NOTE,
};

export const BITC_SM_SLUGS = Object.keys(BITC_SM_NOTES);
