import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GE_TR_IDENTITIES_NOTE } from "./identities";
import { SSC_GE_TR_HEIGHTS_NOTE } from "./heights";

export { SSC_GE_TR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geometry/trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssg-tr-` here and `ssgtr-` on concept slugs.
 *
 * 2 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GE_TR_NOTES: Record<string, SubtopicNote> = {
  "ssg-tr-identities": SSC_GE_TR_IDENTITIES_NOTE,
  "ssg-tr-heights": SSC_GE_TR_HEIGHTS_NOTE,
};

export const SSC_GE_TR_SLUGS = Object.keys(SSC_GE_TR_NOTES);
