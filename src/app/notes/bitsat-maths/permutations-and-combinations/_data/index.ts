import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_PC_ARRANGE_NOTE } from "./arrange";

export { BITM_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/permutations-and-combinations/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-pc-` here, `bitmpc-` on concepts.
 */
export const BITM_PC_NOTES: Record<string, SubtopicNote> = {
  "bitm-pc-arrange": BITM_PC_ARRANGE_NOTE,
};

export const BITM_PC_SLUGS = Object.keys(BITM_PC_NOTES);
