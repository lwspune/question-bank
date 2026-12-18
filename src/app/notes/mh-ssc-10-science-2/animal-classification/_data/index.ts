import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S2_AC_BASIS_NOTE } from "./basis";
import { SSC_S2_AC_NONCHORDATES_NOTE } from "./nonchordates";
import { SSC_S2_AC_CHORDATES_NOTE } from "./chordates";

export { SSC_S2_AC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-2/animal-classification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss2-ac-` here and `ss2ac-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S2_AC_NOTES: Record<string, SubtopicNote> = {
  "ss2-ac-basis": SSC_S2_AC_BASIS_NOTE,
  "ss2-ac-nonchordates": SSC_S2_AC_NONCHORDATES_NOTE,
  "ss2-ac-chordates": SSC_S2_AC_CHORDATES_NOTE,
};

export const SSC_S2_AC_SLUGS = Object.keys(SSC_S2_AC_NOTES);
