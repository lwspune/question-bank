import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S2_HE_HEREDITY_NOTE } from "./heredity";
import { SSC_S2_HE_MENDEL_NOTE } from "./mendel";
import { SSC_S2_HE_THEORIES_NOTE } from "./theories";
import { SSC_S2_HE_EVIDENCES_NOTE } from "./evidences";

export { SSC_S2_HE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-2/heredity-and-evolution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss2-he-` here and `ss2he-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S2_HE_NOTES: Record<string, SubtopicNote> = {
  "ss2-he-heredity": SSC_S2_HE_HEREDITY_NOTE,
  "ss2-he-mendel": SSC_S2_HE_MENDEL_NOTE,
  "ss2-he-theories": SSC_S2_HE_THEORIES_NOTE,
  "ss2-he-evidences": SSC_S2_HE_EVIDENCES_NOTE,
};

export const SSC_S2_HE_SLUGS = Object.keys(SSC_S2_HE_NOTES);
