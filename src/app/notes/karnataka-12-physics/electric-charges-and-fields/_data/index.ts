import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_EF_CHARGE_NOTE } from "./charge";
import { KA_PH_EF_COULOMB_NOTE } from "./coulomb";
import { KA_PH_EF_FIELD_NOTE } from "./field";
import { KA_PH_EF_DIPOLE_NOTE } from "./dipole";
import { KA_PH_EF_GAUSS_NOTE } from "./gauss";
import { KA_PH_EF_APPLICATIONS_NOTE } from "./applications";

export { KA_PH_EF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/electric-charges-and-fields/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-ef-` here and `kapef-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_EF_NOTES: Record<string, SubtopicNote> = {
  "kap-ef-charge": KA_PH_EF_CHARGE_NOTE,
  "kap-ef-coulomb": KA_PH_EF_COULOMB_NOTE,
  "kap-ef-field": KA_PH_EF_FIELD_NOTE,
  "kap-ef-dipole": KA_PH_EF_DIPOLE_NOTE,
  "kap-ef-gauss": KA_PH_EF_GAUSS_NOTE,
  "kap-ef-applications": KA_PH_EF_APPLICATIONS_NOTE,
};

export const KA_PH_EF_SLUGS = Object.keys(KA_PH_EF_NOTES);
