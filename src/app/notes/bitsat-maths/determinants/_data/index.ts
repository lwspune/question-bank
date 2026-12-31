import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_DT_PROPS_NOTE } from "./props";
import { BITM_DT_LINEAR_NOTE } from "./linear";

export { BITM_DT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/determinants/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-dt-` here, `bitmdt-` on concepts.
 */
export const BITM_DT_NOTES: Record<string, SubtopicNote> = {
  "bitm-dt-props": BITM_DT_PROPS_NOTE,
  "bitm-dt-linear": BITM_DT_LINEAR_NOTE,
};

export const BITM_DT_SLUGS = Object.keys(BITM_DT_NOTES);
