import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_MW_HOUSEHOLD_NOTE } from "./household";
import { RJ_BI_MW_INDUSTRIAL_NOTE } from "./industrial";
import { RJ_BI_MW_SEWAGE_NOTE } from "./sewage";
import { RJ_BI_MW_BIOGAS_NOTE } from "./biogas";
import { RJ_BI_MW_BIOCONTROL_NOTE } from "./biocontrol";
import { RJ_BI_MW_BIOFERTILISERS_NOTE } from "./biofertilisers";

export { RJ_BI_MW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/microbes-in-human-welfare/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-mw-` here and `rjbmw-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_MW_NOTES: Record<string, SubtopicNote> = {
  "rjb-mw-household": RJ_BI_MW_HOUSEHOLD_NOTE,
  "rjb-mw-industrial": RJ_BI_MW_INDUSTRIAL_NOTE,
  "rjb-mw-sewage": RJ_BI_MW_SEWAGE_NOTE,
  "rjb-mw-biogas": RJ_BI_MW_BIOGAS_NOTE,
  "rjb-mw-biocontrol": RJ_BI_MW_BIOCONTROL_NOTE,
  "rjb-mw-biofertilisers": RJ_BI_MW_BIOFERTILISERS_NOTE,
};

export const RJ_BI_MW_SLUGS = Object.keys(RJ_BI_MW_NOTES);
