import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_MX_INVERSE_NOTE } from "./inverse";

export { BITM_MX_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/matrices/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-mx-` here, `bitmmx-` on concepts.
 */
export const BITM_MX_NOTES: Record<string, SubtopicNote> = {
  "bitm-mx-inverse": BITM_MX_INVERSE_NOTE,
};

export const BITM_MX_SLUGS = Object.keys(BITM_MX_NOTES);
