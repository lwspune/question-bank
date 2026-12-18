import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GE_PY_TRIPLET_NOTE } from "./triplet";
import { SSC_GE_PY_SPECIAL_NOTE } from "./special";
import { SSC_GE_PY_SIMILARITY_NOTE } from "./similarity";
import { SSC_GE_PY_MEAN_NOTE } from "./mean";
import { SSC_GE_PY_THEOREM_NOTE } from "./theorem";
import { SSC_GE_PY_APPLICATION_NOTE } from "./application";
import { SSC_GE_PY_APOLLONIUS_NOTE } from "./apollonius";

export { SSC_GE_PY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geometry/pythagoras-theorem/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssg-py-` here and `ssgpy-` on concept slugs.
 *
 * 7 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GE_PY_NOTES: Record<string, SubtopicNote> = {
  "ssg-py-triplet": SSC_GE_PY_TRIPLET_NOTE,
  "ssg-py-special": SSC_GE_PY_SPECIAL_NOTE,
  "ssg-py-similarity": SSC_GE_PY_SIMILARITY_NOTE,
  "ssg-py-mean": SSC_GE_PY_MEAN_NOTE,
  "ssg-py-theorem": SSC_GE_PY_THEOREM_NOTE,
  "ssg-py-application": SSC_GE_PY_APPLICATION_NOTE,
  "ssg-py-apollonius": SSC_GE_PY_APOLLONIUS_NOTE,
};

export const SSC_GE_PY_SLUGS = Object.keys(SSC_GE_PY_NOTES);
