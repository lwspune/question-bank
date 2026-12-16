import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S2_DM_TYPES_NOTE } from "./types";
import { SSC_S2_DM_MANAGEMENT_NOTE } from "./management";
import { SSC_S2_DM_FIRSTAID_NOTE } from "./firstaid";

export { SSC_S2_DM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-2/disaster-management/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss2-dm-` here and `ss2dm-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S2_DM_NOTES: Record<string, SubtopicNote> = {
  "ss2-dm-types": SSC_S2_DM_TYPES_NOTE,
  "ss2-dm-management": SSC_S2_DM_MANAGEMENT_NOTE,
  "ss2-dm-firstaid": SSC_S2_DM_FIRSTAID_NOTE,
};

export const SSC_S2_DM_SLUGS = Object.keys(SSC_S2_DM_NOTES);
