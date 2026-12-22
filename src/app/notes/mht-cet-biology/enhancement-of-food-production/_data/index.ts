import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_EF_BREEDING_NOTE } from "./breeding";
import { CET_BI_EF_TISSUE_CULTURE_NOTE } from "./tissue-culture";
import { CET_BI_EF_SCP_NOTE } from "./scp";
import { CET_BI_EF_BIOFORTIFICATION_NOTE } from "./biofortification";
import { CET_BI_EF_ANIMAL_HUSBANDRY_NOTE } from "./animal-husbandry";
import { CET_BI_EF_HOUSEHOLD_NOTE } from "./household";
import { CET_BI_EF_INDUSTRIAL_NOTE } from "./industrial";
import { CET_BI_EF_SEWAGE_NOTE } from "./sewage";
import { CET_BI_EF_BIOGAS_NOTE } from "./biogas";
import { CET_BI_EF_BIOCONTROL_NOTE } from "./biocontrol";
import { CET_BI_EF_BIOFERTILIZERS_NOTE } from "./biofertilizers";

export { CET_BI_EF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/enhancement-of-food-production/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-ef-` here and `cetbef-` on concept slugs.
 *
 * 11 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_EF_NOTES: Record<string, SubtopicNote> = {
  "cetb-ef-breeding": CET_BI_EF_BREEDING_NOTE,
  "cetb-ef-tissue-culture": CET_BI_EF_TISSUE_CULTURE_NOTE,
  "cetb-ef-scp": CET_BI_EF_SCP_NOTE,
  "cetb-ef-biofortification": CET_BI_EF_BIOFORTIFICATION_NOTE,
  "cetb-ef-animal-husbandry": CET_BI_EF_ANIMAL_HUSBANDRY_NOTE,
  "cetb-ef-household": CET_BI_EF_HOUSEHOLD_NOTE,
  "cetb-ef-industrial": CET_BI_EF_INDUSTRIAL_NOTE,
  "cetb-ef-sewage": CET_BI_EF_SEWAGE_NOTE,
  "cetb-ef-biogas": CET_BI_EF_BIOGAS_NOTE,
  "cetb-ef-biocontrol": CET_BI_EF_BIOCONTROL_NOTE,
  "cetb-ef-biofertilizers": CET_BI_EF_BIOFERTILIZERS_NOTE,
};

export const CET_BI_EF_SLUGS = Object.keys(CET_BI_EF_NOTES);
