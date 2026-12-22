import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_MW_HOUSEHOLD_NOTE } from "./household";
import { BH_BI_MW_INDUSTRIAL_NOTE } from "./industrial";
import { BH_BI_MW_SEWAGE_NOTE } from "./sewage";
import { BH_BI_MW_BIOCONTROL_NOTE } from "./biocontrol";
import { BH_BI_MW_BIOFERTILISERS_NOTE } from "./biofertilisers";

export { BH_BI_MW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/microbes-in-human-welfare/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-mw-` here and `bhbmw-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_MW_NOTES: Record<string, SubtopicNote> = {
  "bhb-mw-household": BH_BI_MW_HOUSEHOLD_NOTE,
  "bhb-mw-industrial": BH_BI_MW_INDUSTRIAL_NOTE,
  "bhb-mw-sewage": BH_BI_MW_SEWAGE_NOTE,
  "bhb-mw-biocontrol": BH_BI_MW_BIOCONTROL_NOTE,
  "bhb-mw-biofertilisers": BH_BI_MW_BIOFERTILISERS_NOTE,
};

export const BH_BI_MW_SLUGS = Object.keys(BH_BI_MW_NOTES);
