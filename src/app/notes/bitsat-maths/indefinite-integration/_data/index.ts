import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_II_SUBSTITUTION_NOTE } from "./substitution";

export { BITM_II_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/indefinite-integration/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-ii-` here, `bitmii-` on concepts.
 */
export const BITM_II_NOTES: Record<string, SubtopicNote> = {
  "bitm-ii-substitution": BITM_II_SUBSTITUTION_NOTE,
};

export const BITM_II_SLUGS = Object.keys(BITM_II_NOTES);
