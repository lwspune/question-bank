import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_MW_HOUSEHOLD_NOTE } from "./household";
import { CB_BI_MW_INDUSTRIAL_NOTE } from "./industrial";
import { CB_BI_MW_SEWAGE_NOTE } from "./sewage";
import { CB_BI_MW_BIOGAS_NOTE } from "./biogas";
import { CB_BI_MW_BIOCONTROL_NOTE } from "./biocontrol";
import { CB_BI_MW_BIOFERTILISERS_NOTE } from "./biofertilisers";

export { CB_BI_MW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/microbes-in-human-welfare/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-mw-` here and `cbbmw-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_MW_NOTES: Record<string, SubtopicNote> = {
  "cbb-mw-household": CB_BI_MW_HOUSEHOLD_NOTE,
  "cbb-mw-industrial": CB_BI_MW_INDUSTRIAL_NOTE,
  "cbb-mw-sewage": CB_BI_MW_SEWAGE_NOTE,
  "cbb-mw-biogas": CB_BI_MW_BIOGAS_NOTE,
  "cbb-mw-biocontrol": CB_BI_MW_BIOCONTROL_NOTE,
  "cbb-mw-biofertilisers": CB_BI_MW_BIOFERTILISERS_NOTE,
};

export const CB_BI_MW_SLUGS = Object.keys(CB_BI_MW_NOTES);
