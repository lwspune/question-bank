import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GE_GC_DIVISION_NOTE } from "./division";
import { SSC_GE_GC_SIMILAR_NOTE } from "./similar";
import { SSC_GE_GC_TANGENT_NOTE } from "./tangent";

export { SSC_GE_GC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geometry/geometric-constructions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssg-gc-` here and `ssggc-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GE_GC_NOTES: Record<string, SubtopicNote> = {
  "ssg-gc-division": SSC_GE_GC_DIVISION_NOTE,
  "ssg-gc-similar": SSC_GE_GC_SIMILAR_NOTE,
  "ssg-gc-tangent": SSC_GE_GC_TANGENT_NOTE,
};

export const SSC_GE_GC_SLUGS = Object.keys(SSC_GE_GC_NOTES);
