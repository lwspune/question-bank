import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_EF_BREEDING_NOTE } from "./breeding";
import { HSC_BI_EF_TISSUE_CULTURE_NOTE } from "./tissue-culture";
import { HSC_BI_EF_SCP_NOTE } from "./scp";
import { HSC_BI_EF_ANIMAL_HUSBANDRY_NOTE } from "./animal-husbandry";
import { HSC_BI_EF_HOUSEHOLD_NOTE } from "./household";
import { HSC_BI_EF_INDUSTRIAL_NOTE } from "./industrial";
import { HSC_BI_EF_SEWAGE_NOTE } from "./sewage";
import { HSC_BI_EF_BIOGAS_NOTE } from "./biogas";
import { HSC_BI_EF_BIOCONTROL_NOTE } from "./biocontrol";
import { HSC_BI_EF_BIOFERTILIZERS_NOTE } from "./biofertilizers";

export { HSC_BI_EF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/enhancement-of-food-production/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-ef-` here and `hscbef-` on concept slugs.
 *
 * 10 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_EF_NOTES: Record<string, SubtopicNote> = {
  "hscb-ef-breeding": HSC_BI_EF_BREEDING_NOTE,
  "hscb-ef-tissue-culture": HSC_BI_EF_TISSUE_CULTURE_NOTE,
  "hscb-ef-scp": HSC_BI_EF_SCP_NOTE,
  "hscb-ef-animal-husbandry": HSC_BI_EF_ANIMAL_HUSBANDRY_NOTE,
  "hscb-ef-household": HSC_BI_EF_HOUSEHOLD_NOTE,
  "hscb-ef-industrial": HSC_BI_EF_INDUSTRIAL_NOTE,
  "hscb-ef-sewage": HSC_BI_EF_SEWAGE_NOTE,
  "hscb-ef-biogas": HSC_BI_EF_BIOGAS_NOTE,
  "hscb-ef-biocontrol": HSC_BI_EF_BIOCONTROL_NOTE,
  "hscb-ef-biofertilizers": HSC_BI_EF_BIOFERTILIZERS_NOTE,
};

export const HSC_BI_EF_SLUGS = Object.keys(HSC_BI_EF_NOTES);
