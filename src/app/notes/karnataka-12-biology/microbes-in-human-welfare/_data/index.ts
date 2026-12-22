import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_MW_HOUSEHOLD_NOTE } from "./household";
import { KA_BI_MW_INDUSTRIAL_NOTE } from "./industrial";
import { KA_BI_MW_SEWAGE_NOTE } from "./sewage";
import { KA_BI_MW_BIOCONTROL_NOTE } from "./biocontrol";
import { KA_BI_MW_BIOFERTILISERS_NOTE } from "./biofertilisers";

export { KA_BI_MW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/microbes-in-human-welfare/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-mw-` here and `kabmw-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_MW_NOTES: Record<string, SubtopicNote> = {
  "kab-mw-household": KA_BI_MW_HOUSEHOLD_NOTE,
  "kab-mw-industrial": KA_BI_MW_INDUSTRIAL_NOTE,
  "kab-mw-sewage": KA_BI_MW_SEWAGE_NOTE,
  "kab-mw-biocontrol": KA_BI_MW_BIOCONTROL_NOTE,
  "kab-mw-biofertilisers": KA_BI_MW_BIOFERTILISERS_NOTE,
};

export const KA_BI_MW_SLUGS = Object.keys(KA_BI_MW_NOTES);
