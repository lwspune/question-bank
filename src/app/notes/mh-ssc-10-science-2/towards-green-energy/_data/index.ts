import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S2_GE_SOURCES_NOTE } from "./sources";
import { SSC_S2_GE_RENEWABLE_NOTE } from "./renewable";
import { SSC_S2_GE_TECHNOLOGY_NOTE } from "./technology";

export { SSC_S2_GE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-2/towards-green-energy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss2-ge-` here and `ss2ge-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S2_GE_NOTES: Record<string, SubtopicNote> = {
  "ss2-ge-sources": SSC_S2_GE_SOURCES_NOTE,
  "ss2-ge-renewable": SSC_S2_GE_RENEWABLE_NOTE,
  "ss2-ge-technology": SSC_S2_GE_TECHNOLOGY_NOTE,
};

export const SSC_S2_GE_SLUGS = Object.keys(SSC_S2_GE_NOTES);
