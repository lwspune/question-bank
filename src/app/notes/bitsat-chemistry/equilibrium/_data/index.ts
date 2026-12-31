import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_EQ_IONIC_NOTE } from "./ionic";

export { BITC_EQ_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/equilibrium/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-eq-` here, `bitceq-` on concepts.
 */
export const BITC_EQ_NOTES: Record<string, SubtopicNote> = {
  "bitc-eq-ionic": BITC_EQ_IONIC_NOTE,
};

export const BITC_EQ_SLUGS = Object.keys(BITC_EQ_NOTES);
