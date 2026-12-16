import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S2_L2_TYPES_NOTE } from "./types";
import { SSC_S2_L2_HUMAN_NOTE } from "./human";
import { SSC_S2_L2_HEALTH_NOTE } from "./health";

export { SSC_S2_L2_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-2/life-processes-in-living-organisms-part-2/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss2-l2-` here and `ss2l2-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S2_L2_NOTES: Record<string, SubtopicNote> = {
  "ss2-l2-types": SSC_S2_L2_TYPES_NOTE,
  "ss2-l2-human": SSC_S2_L2_HUMAN_NOTE,
  "ss2-l2-health": SSC_S2_L2_HEALTH_NOTE,
};

export const SSC_S2_L2_SLUGS = Object.keys(SSC_S2_L2_NOTES);
