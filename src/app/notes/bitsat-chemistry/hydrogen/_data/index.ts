import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_HY_BASICS_NOTE } from "./basics";

export { BITC_HY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/hydrogen/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-hy-` here, `bitchy-` on concepts.
 */
export const BITC_HY_NOTES: Record<string, SubtopicNote> = {
  "bitc-hy-basics": BITC_HY_BASICS_NOTE,
};

export const BITC_HY_SLUGS = Object.keys(BITC_HY_NOTES);
