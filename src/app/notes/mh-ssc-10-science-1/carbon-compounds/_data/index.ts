import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S1_CC_BONDS_NOTE } from "./bonds";
import { SSC_S1_CC_HYDROCARBONS_NOTE } from "./hydrocarbons";
import { SSC_S1_CC_FUNCTIONAL_NOTE } from "./functional";
import { SSC_S1_CC_NOMENCLATURE_NOTE } from "./nomenclature";
import { SSC_S1_CC_PROPERTIES_NOTE } from "./properties";

export { SSC_S1_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-1/carbon-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss1-cc-` here and `ss1cc-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S1_CC_NOTES: Record<string, SubtopicNote> = {
  "ss1-cc-bonds": SSC_S1_CC_BONDS_NOTE,
  "ss1-cc-hydrocarbons": SSC_S1_CC_HYDROCARBONS_NOTE,
  "ss1-cc-functional": SSC_S1_CC_FUNCTIONAL_NOTE,
  "ss1-cc-nomenclature": SSC_S1_CC_NOMENCLATURE_NOTE,
  "ss1-cc-properties": SSC_S1_CC_PROPERTIES_NOTE,
};

export const SSC_S1_CC_SLUGS = Object.keys(SSC_S1_CC_NOTES);
