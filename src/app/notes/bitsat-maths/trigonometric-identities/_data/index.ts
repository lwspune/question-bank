import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_TI_IDENTITIES_NOTE } from "./identities";

export { BITM_TI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/trigonometric-identities/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-ti-` here, `bitmti-` on concepts.
 */
export const BITM_TI_NOTES: Record<string, SubtopicNote> = {
  "bitm-ti-identities": BITM_TI_IDENTITIES_NOTE,
};

export const BITM_TI_SLUGS = Object.keys(BITM_TI_NOTES);
