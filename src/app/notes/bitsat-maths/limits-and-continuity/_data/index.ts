import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_LC_LIMITS_NOTE } from "./limits";
import { BITM_LC_CONTINUITY_NOTE } from "./continuity";

export { BITM_LC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/limits-and-continuity/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-lc-` here, `bitmlc-` on concepts.
 */
export const BITM_LC_NOTES: Record<string, SubtopicNote> = {
  "bitm-lc-limits": BITM_LC_LIMITS_NOTE,
  "bitm-lc-continuity": BITM_LC_CONTINUITY_NOTE,
};

export const BITM_LC_SLUGS = Object.keys(BITM_LC_NOTES);
