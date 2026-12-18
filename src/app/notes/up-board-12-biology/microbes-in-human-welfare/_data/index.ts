import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_MW_HOUSEHOLD_NOTE } from "./household";
import { UP_BI_MW_INDUSTRIAL_NOTE } from "./industrial";
import { UP_BI_MW_SEWAGE_NOTE } from "./sewage";
import { UP_BI_MW_BIOGAS_NOTE } from "./biogas";
import { UP_BI_MW_BIOCONTROL_NOTE } from "./biocontrol";
import { UP_BI_MW_BIOFERTILISERS_NOTE } from "./biofertilisers";

export { UP_BI_MW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/microbes-in-human-welfare/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-mw-` here and `upbmw-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_MW_NOTES: Record<string, SubtopicNote> = {
  "upb-mw-household": UP_BI_MW_HOUSEHOLD_NOTE,
  "upb-mw-industrial": UP_BI_MW_INDUSTRIAL_NOTE,
  "upb-mw-sewage": UP_BI_MW_SEWAGE_NOTE,
  "upb-mw-biogas": UP_BI_MW_BIOGAS_NOTE,
  "upb-mw-biocontrol": UP_BI_MW_BIOCONTROL_NOTE,
  "upb-mw-biofertilisers": UP_BI_MW_BIOFERTILISERS_NOTE,
};

export const UP_BI_MW_SLUGS = Object.keys(UP_BI_MW_NOTES);
