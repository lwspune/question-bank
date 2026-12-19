import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_GP_OCCURRENCE_NOTE } from "./occurrence";
import { BH_CH_GP_CONCENTRATION_NOTE } from "./concentration";
import { BH_CH_GP_EXTRACTION_NOTE } from "./extraction";
import { BH_CH_GP_THERMODYNAMIC_NOTE } from "./thermodynamic";
import { BH_CH_GP_ELECTROCHEMICAL_NOTE } from "./electrochemical";
import { BH_CH_GP_REFINING_NOTE } from "./refining";

export { BH_CH_GP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/isolation-of-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-gp-` here and `bhcgp-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_GP_NOTES: Record<string, SubtopicNote> = {
  "bhc-gp-occurrence": BH_CH_GP_OCCURRENCE_NOTE,
  "bhc-gp-concentration": BH_CH_GP_CONCENTRATION_NOTE,
  "bhc-gp-extraction": BH_CH_GP_EXTRACTION_NOTE,
  "bhc-gp-thermodynamic": BH_CH_GP_THERMODYNAMIC_NOTE,
  "bhc-gp-electrochemical": BH_CH_GP_ELECTROCHEMICAL_NOTE,
  "bhc-gp-refining": BH_CH_GP_REFINING_NOTE,
};

export const BH_CH_GP_SLUGS = Object.keys(BH_CH_GP_NOTES);
