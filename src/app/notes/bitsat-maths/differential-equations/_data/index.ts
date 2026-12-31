import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_DE_FIRST_ORDER_NOTE } from "./first-order";

export { BITM_DE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/differential-equations/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-de-` here, `bitmde-` on concepts.
 */
export const BITM_DE_NOTES: Record<string, SubtopicNote> = {
  "bitm-de-first-order": BITM_DE_FIRST_ORDER_NOTE,
};

export const BITM_DE_SLUGS = Object.keys(BITM_DE_NOTES);
