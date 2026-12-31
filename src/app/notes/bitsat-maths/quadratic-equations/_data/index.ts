import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_QE_COEFF_NOTE } from "./coeff";
import { BITM_QE_NATURE_NOTE } from "./nature";

export { BITM_QE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/quadratic-equations/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-qe-` here, `bitmqe-` on concepts.
 */
export const BITM_QE_NOTES: Record<string, SubtopicNote> = {
  "bitm-qe-coeff": BITM_QE_COEFF_NOTE,
  "bitm-qe-nature": BITM_QE_NATURE_NOTE,
};

export const BITM_QE_SLUGS = Object.keys(BITM_QE_NOTES);
