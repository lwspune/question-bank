import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_EF_CHARGE_NOTE } from "./charge";
import { BH_PH_EF_COULOMB_NOTE } from "./coulomb";
import { BH_PH_EF_FIELD_NOTE } from "./field";
import { BH_PH_EF_DIPOLE_NOTE } from "./dipole";
import { BH_PH_EF_GAUSS_NOTE } from "./gauss";
import { BH_PH_EF_APPLICATIONS_NOTE } from "./applications";

export { BH_PH_EF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/electric-charges-and-fields/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-ef-` here and `bhpef-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_EF_NOTES: Record<string, SubtopicNote> = {
  "bhp-ef-charge": BH_PH_EF_CHARGE_NOTE,
  "bhp-ef-coulomb": BH_PH_EF_COULOMB_NOTE,
  "bhp-ef-field": BH_PH_EF_FIELD_NOTE,
  "bhp-ef-dipole": BH_PH_EF_DIPOLE_NOTE,
  "bhp-ef-gauss": BH_PH_EF_GAUSS_NOTE,
  "bhp-ef-applications": BH_PH_EF_APPLICATIONS_NOTE,
};

export const BH_PH_EF_SLUGS = Object.keys(BH_PH_EF_NOTES);
