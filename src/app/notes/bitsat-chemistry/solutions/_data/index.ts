import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_SN_COLLIGATIVE_NOTE } from "./colligative";

export { BITC_SN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/solutions/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-sn-` here, `bitcsn-` on concepts.
 */
export const BITC_SN_NOTES: Record<string, SubtopicNote> = {
  "bitc-sn-colligative": BITC_SN_COLLIGATIVE_NOTE,
};

export const BITC_SN_SLUGS = Object.keys(BITC_SN_NOTES);
