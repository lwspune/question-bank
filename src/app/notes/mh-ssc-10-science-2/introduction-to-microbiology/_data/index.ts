import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S2_MI_INDUSTRIAL_NOTE } from "./industrial";
import { SSC_S2_MI_PROBIOTICS_NOTE } from "./probiotics";

export { SSC_S2_MI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-2/introduction-to-microbiology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss2-mi-` here and `ss2mi-` on concept slugs.
 *
 * 2 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S2_MI_NOTES: Record<string, SubtopicNote> = {
  "ss2-mi-industrial": SSC_S2_MI_INDUSTRIAL_NOTE,
  "ss2-mi-probiotics": SSC_S2_MI_PROBIOTICS_NOTE,
};

export const SSC_S2_MI_SLUGS = Object.keys(SSC_S2_MI_NOTES);
