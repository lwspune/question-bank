import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_HD_ANGLES_NOTE } from "./angles";

export { BITM_HD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/height-and-distance/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-hd-` here, `bitmhd-` on concepts.
 */
export const BITM_HD_NOTES: Record<string, SubtopicNote> = {
  "bitm-hd-angles": BITM_HD_ANGLES_NOTE,
};

export const BITM_HD_SLUGS = Object.keys(BITM_HD_NOTES);
