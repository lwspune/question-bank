import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_CS_CIRCLE_NOTE } from "./circle";
import { BITM_CS_ELLIPSE_NOTE } from "./ellipse";
import { BITM_CS_PARABOLA_NOTE } from "./parabola";

export { BITM_CS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/conic-sections/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-cs-` here, `bitmcs-` on concepts.
 */
export const BITM_CS_NOTES: Record<string, SubtopicNote> = {
  "bitm-cs-circle": BITM_CS_CIRCLE_NOTE,
  "bitm-cs-ellipse": BITM_CS_ELLIPSE_NOTE,
  "bitm-cs-parabola": BITM_CS_PARABOLA_NOTE,
};

export const BITM_CS_SLUGS = Object.keys(BITM_CS_NOTES);
