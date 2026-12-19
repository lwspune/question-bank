import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_SC_ADSORPTION_NOTE } from "./adsorption";
import { BH_CH_SC_CATALYSIS_NOTE } from "./catalysis";
import { BH_CH_SC_COLLOIDS_NOTE } from "./colloids";
import { BH_CH_SC_CLASSIFICATION_NOTE } from "./classification";
import { BH_CH_SC_PREPARATION_NOTE } from "./preparation";
import { BH_CH_SC_PURIFICATION_NOTE } from "./purification";
import { BH_CH_SC_PROPERTIES_NOTE } from "./properties";
import { BH_CH_SC_EMULSIONS_NOTE } from "./emulsions";

export { BH_CH_SC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/surface-chemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-sc-` here and `bhcsc-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_SC_NOTES: Record<string, SubtopicNote> = {
  "bhc-sc-adsorption": BH_CH_SC_ADSORPTION_NOTE,
  "bhc-sc-catalysis": BH_CH_SC_CATALYSIS_NOTE,
  "bhc-sc-colloids": BH_CH_SC_COLLOIDS_NOTE,
  "bhc-sc-classification": BH_CH_SC_CLASSIFICATION_NOTE,
  "bhc-sc-preparation": BH_CH_SC_PREPARATION_NOTE,
  "bhc-sc-purification": BH_CH_SC_PURIFICATION_NOTE,
  "bhc-sc-properties": BH_CH_SC_PROPERTIES_NOTE,
  "bhc-sc-emulsions": BH_CH_SC_EMULSIONS_NOTE,
};

export const BH_CH_SC_SLUGS = Object.keys(BH_CH_SC_NOTES);
