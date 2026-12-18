import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S1_PC_MENDELEEV_NOTE } from "./mendeleev";
import { SSC_S1_PC_MODERN_NOTE } from "./modern";
import { SSC_S1_PC_CONFIGURATION_NOTE } from "./configuration";
import { SSC_S1_PC_TRENDS_NOTE } from "./trends";

export { SSC_S1_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-1/periodic-classification-of-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss1-pc-` here and `ss1pc-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S1_PC_NOTES: Record<string, SubtopicNote> = {
  "ss1-pc-mendeleev": SSC_S1_PC_MENDELEEV_NOTE,
  "ss1-pc-modern": SSC_S1_PC_MODERN_NOTE,
  "ss1-pc-configuration": SSC_S1_PC_CONFIGURATION_NOTE,
  "ss1-pc-trends": SSC_S1_PC_TRENDS_NOTE,
};

export const SSC_S1_PC_SLUGS = Object.keys(SSC_S1_PC_NOTES);
