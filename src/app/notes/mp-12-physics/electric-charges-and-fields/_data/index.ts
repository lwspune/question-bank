import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_EF_CHARGE_NOTE } from "./charge";
import { MP_PH_EF_COULOMB_NOTE } from "./coulomb";
import { MP_PH_EF_FIELD_NOTE } from "./field";
import { MP_PH_EF_DIPOLE_NOTE } from "./dipole";
import { MP_PH_EF_GAUSS_NOTE } from "./gauss";
import { MP_PH_EF_APPLICATIONS_NOTE } from "./applications";

export { MP_PH_EF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/electric-charges-and-fields/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-ef-` here and `mppef-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_EF_NOTES: Record<string, SubtopicNote> = {
  "mpp-ef-charge": MP_PH_EF_CHARGE_NOTE,
  "mpp-ef-coulomb": MP_PH_EF_COULOMB_NOTE,
  "mpp-ef-field": MP_PH_EF_FIELD_NOTE,
  "mpp-ef-dipole": MP_PH_EF_DIPOLE_NOTE,
  "mpp-ef-gauss": MP_PH_EF_GAUSS_NOTE,
  "mpp-ef-applications": MP_PH_EF_APPLICATIONS_NOTE,
};

export const MP_PH_EF_SLUGS = Object.keys(MP_PH_EF_NOTES);
