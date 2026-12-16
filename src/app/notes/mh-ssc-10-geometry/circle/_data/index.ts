import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GE_CI_TANGENT_NOTE } from "./tangent";
import { SSC_GE_CI_SEGMENTS_NOTE } from "./segments";
import { SSC_GE_CI_TOUCHING_NOTE } from "./touching";
import { SSC_GE_CI_MEASURE_NOTE } from "./measure";
import { SSC_GE_CI_ARCS_NOTE } from "./arcs";
import { SSC_GE_CI_INSCRIBED_NOTE } from "./inscribed";
import { SSC_GE_CI_CYCLIC_NOTE } from "./cyclic";
import { SSC_GE_CI_CHORDS_NOTE } from "./chords";

export { SSC_GE_CI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geometry/circle/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssg-ci-` here and `ssgci-` on concept slugs.
 *
 * 8 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GE_CI_NOTES: Record<string, SubtopicNote> = {
  "ssg-ci-tangent": SSC_GE_CI_TANGENT_NOTE,
  "ssg-ci-segments": SSC_GE_CI_SEGMENTS_NOTE,
  "ssg-ci-touching": SSC_GE_CI_TOUCHING_NOTE,
  "ssg-ci-measure": SSC_GE_CI_MEASURE_NOTE,
  "ssg-ci-arcs": SSC_GE_CI_ARCS_NOTE,
  "ssg-ci-inscribed": SSC_GE_CI_INSCRIBED_NOTE,
  "ssg-ci-cyclic": SSC_GE_CI_CYCLIC_NOTE,
  "ssg-ci-chords": SSC_GE_CI_CHORDS_NOTE,
};

export const SSC_GE_CI_SLUGS = Object.keys(SSC_GE_CI_NOTES);
