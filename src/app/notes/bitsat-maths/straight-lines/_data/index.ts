import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_SL_DISTANCE_AREA_NOTE } from "./distance-area";

export { BITM_SL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/straight-lines/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-sl-` here, `bitmsl-` on concepts.
 */
export const BITM_SL_NOTES: Record<string, SubtopicNote> = {
  "bitm-sl-distance-area": BITM_SL_DISTANCE_AREA_NOTE,
};

export const BITM_SL_SLUGS = Object.keys(BITM_SL_NOTES);
