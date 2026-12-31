import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_SA_BOHR_NOTE } from "./bohr";
import { BITC_SA_DUAL_NOTE } from "./dual";

export { BITC_SA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/structure-of-atom/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-sa-` here, `bitcsa-` on concepts.
 */
export const BITC_SA_NOTES: Record<string, SubtopicNote> = {
  "bitc-sa-bohr": BITC_SA_BOHR_NOTE,
  "bitc-sa-dual": BITC_SA_DUAL_NOTE,
};

export const BITC_SA_SLUGS = Object.keys(BITC_SA_NOTES);
