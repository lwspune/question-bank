import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_TD_LINES_PLANES_NOTE } from "./lines-planes";

export { BITM_TD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/three-dimensional-geometry/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-td-` here, `bitmtd-` on concepts.
 */
export const BITM_TD_NOTES: Record<string, SubtopicNote> = {
  "bitm-td-lines-planes": BITM_TD_LINES_PLANES_NOTE,
};

export const BITM_TD_SLUGS = Object.keys(BITM_TD_NOTES);
