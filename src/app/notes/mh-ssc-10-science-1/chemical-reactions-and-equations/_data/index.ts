import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S1_CR_CHANGES_NOTE } from "./changes";
import { SSC_S1_CR_TYPES_NOTE } from "./types";
import { SSC_S1_CR_RATE_NOTE } from "./rate";
import { SSC_S1_CR_REDOX_NOTE } from "./redox";

export { SSC_S1_CR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-1/chemical-reactions-and-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss1-cr-` here and `ss1cr-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S1_CR_NOTES: Record<string, SubtopicNote> = {
  "ss1-cr-changes": SSC_S1_CR_CHANGES_NOTE,
  "ss1-cr-types": SSC_S1_CR_TYPES_NOTE,
  "ss1-cr-rate": SSC_S1_CR_RATE_NOTE,
  "ss1-cr-redox": SSC_S1_CR_REDOX_NOTE,
};

export const SSC_S1_CR_SLUGS = Object.keys(SSC_S1_CR_NOTES);
