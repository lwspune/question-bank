import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_SQ_APSUM_NOTE } from "./apsum";
import { BITM_SQ_GP_NOTE } from "./gp";

export { BITM_SQ_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/sequences-and-series/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-sq-` here, `bitmsq-` on concepts.
 */
export const BITM_SQ_NOTES: Record<string, SubtopicNote> = {
  "bitm-sq-apsum": BITM_SQ_APSUM_NOTE,
  "bitm-sq-gp": BITM_SQ_GP_NOTE,
};

export const BITM_SQ_SLUGS = Object.keys(BITM_SQ_NOTES);
