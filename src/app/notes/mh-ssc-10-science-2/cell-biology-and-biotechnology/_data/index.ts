import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S2_CB_LEVELS_NOTE } from "./levels";
import { SSC_S2_CB_BIOTECHNOLOGY_NOTE } from "./biotechnology";
import { SSC_S2_CB_GENETIC_NOTE } from "./genetic";
import { SSC_S2_CB_PROTEINS_NOTE } from "./proteins";

export { SSC_S2_CB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-2/cell-biology-and-biotechnology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss2-cb-` here and `ss2cb-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S2_CB_NOTES: Record<string, SubtopicNote> = {
  "ss2-cb-levels": SSC_S2_CB_LEVELS_NOTE,
  "ss2-cb-biotechnology": SSC_S2_CB_BIOTECHNOLOGY_NOTE,
  "ss2-cb-genetic": SSC_S2_CB_GENETIC_NOTE,
  "ss2-cb-proteins": SSC_S2_CB_PROTEINS_NOTE,
};

export const SSC_S2_CB_SLUGS = Object.keys(SSC_S2_CB_NOTES);
