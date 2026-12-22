import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_SC_ADSORPTION_NOTE } from "./adsorption";
import { RJ_CH_SC_CATALYSIS_NOTE } from "./catalysis";
import { RJ_CH_SC_PREPARATION_NOTE } from "./preparation";
import { RJ_CH_SC_PURIFICATION_NOTE } from "./purification";
import { RJ_CH_SC_PROPERTIES_NOTE } from "./properties";
import { RJ_CH_SC_AROUND_US_NOTE } from "./around-us";

export { RJ_CH_SC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/surface-chemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-sc-` here and `rjcsc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_SC_NOTES: Record<string, SubtopicNote> = {
  "rjc-sc-adsorption": RJ_CH_SC_ADSORPTION_NOTE,
  "rjc-sc-catalysis": RJ_CH_SC_CATALYSIS_NOTE,
  "rjc-sc-preparation": RJ_CH_SC_PREPARATION_NOTE,
  "rjc-sc-purification": RJ_CH_SC_PURIFICATION_NOTE,
  "rjc-sc-properties": RJ_CH_SC_PROPERTIES_NOTE,
  "rjc-sc-around-us": RJ_CH_SC_AROUND_US_NOTE,
};

export const RJ_CH_SC_SLUGS = Object.keys(RJ_CH_SC_NOTES);
