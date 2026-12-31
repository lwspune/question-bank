import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_RD_OXNUM_NOTE } from "./oxnum";

export { BITC_RD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/redox/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-rd-` here, `bitcrd-` on concepts.
 */
export const BITC_RD_NOTES: Record<string, SubtopicNote> = {
  "bitc-rd-oxnum": BITC_RD_OXNUM_NOTE,
};

export const BITC_RD_SLUGS = Object.keys(BITC_RD_NOTES);
