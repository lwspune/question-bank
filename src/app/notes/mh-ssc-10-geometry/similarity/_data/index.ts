import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GE_SI_RATIO_NOTE } from "./ratio";
import { SSC_GE_SI_BPT_NOTE } from "./bpt";
import { SSC_GE_SI_BISECTOR_NOTE } from "./bisector";
import { SSC_GE_SI_TESTS_NOTE } from "./tests";
import { SSC_GE_SI_AREAS_NOTE } from "./areas";

export { SSC_GE_SI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geometry/similarity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssg-si-` here and `ssgsi-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GE_SI_NOTES: Record<string, SubtopicNote> = {
  "ssg-si-ratio": SSC_GE_SI_RATIO_NOTE,
  "ssg-si-bpt": SSC_GE_SI_BPT_NOTE,
  "ssg-si-bisector": SSC_GE_SI_BISECTOR_NOTE,
  "ssg-si-tests": SSC_GE_SI_TESTS_NOTE,
  "ssg-si-areas": SSC_GE_SI_AREAS_NOTE,
};

export const SSC_GE_SI_SLUGS = Object.keys(SSC_GE_SI_NOTES);
