import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_SC_ADSORPTION_NOTE } from "./adsorption";
import { UP_CH_SC_CATALYSIS_NOTE } from "./catalysis";
import { UP_CH_SC_COLLOIDS_NOTE } from "./colloids";
import { UP_CH_SC_CLASSIFICATION_NOTE } from "./classification";
import { UP_CH_SC_PURIFICATION_NOTE } from "./purification";
import { UP_CH_SC_PROPERTIES_NOTE } from "./properties";
import { UP_CH_SC_AROUND_US_NOTE } from "./around-us";

export { UP_CH_SC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/surface-chemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-sc-` here and `upcsc-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_SC_NOTES: Record<string, SubtopicNote> = {
  "upc-sc-adsorption": UP_CH_SC_ADSORPTION_NOTE,
  "upc-sc-catalysis": UP_CH_SC_CATALYSIS_NOTE,
  "upc-sc-colloids": UP_CH_SC_COLLOIDS_NOTE,
  "upc-sc-classification": UP_CH_SC_CLASSIFICATION_NOTE,
  "upc-sc-purification": UP_CH_SC_PURIFICATION_NOTE,
  "upc-sc-properties": UP_CH_SC_PROPERTIES_NOTE,
  "upc-sc-around-us": UP_CH_SC_AROUND_US_NOTE,
};

export const UP_CH_SC_SLUGS = Object.keys(UP_CH_SC_NOTES);
