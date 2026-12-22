import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_MW_HOUSEHOLD_NOTE } from "./household";
import { MP_BI_MW_INDUSTRIAL_NOTE } from "./industrial";
import { MP_BI_MW_SEWAGE_NOTE } from "./sewage";
import { MP_BI_MW_BIOGAS_NOTE } from "./biogas";
import { MP_BI_MW_BIOCONTROL_NOTE } from "./biocontrol";
import { MP_BI_MW_BIOFERTILISERS_NOTE } from "./biofertilisers";

export { MP_BI_MW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/microbes-in-human-welfare/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-mw-` here and `mpbmw-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_MW_NOTES: Record<string, SubtopicNote> = {
  "mpb-mw-household": MP_BI_MW_HOUSEHOLD_NOTE,
  "mpb-mw-industrial": MP_BI_MW_INDUSTRIAL_NOTE,
  "mpb-mw-sewage": MP_BI_MW_SEWAGE_NOTE,
  "mpb-mw-biogas": MP_BI_MW_BIOGAS_NOTE,
  "mpb-mw-biocontrol": MP_BI_MW_BIOCONTROL_NOTE,
  "mpb-mw-biofertilisers": MP_BI_MW_BIOFERTILISERS_NOTE,
};

export const MP_BI_MW_SLUGS = Object.keys(MP_BI_MW_NOTES);
