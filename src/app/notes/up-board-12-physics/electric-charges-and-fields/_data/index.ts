import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_EF_CHARGE_NOTE } from "./charge";
import { UP_PH_EF_COULOMB_NOTE } from "./coulomb";
import { UP_PH_EF_FIELD_NOTE } from "./field";
import { UP_PH_EF_DIPOLE_NOTE } from "./dipole";
import { UP_PH_EF_GAUSS_NOTE } from "./gauss";
import { UP_PH_EF_APPLICATIONS_NOTE } from "./applications";

export { UP_PH_EF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/electric-charges-and-fields/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-ef-` here and `uppef-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_EF_NOTES: Record<string, SubtopicNote> = {
  "upp-ef-charge": UP_PH_EF_CHARGE_NOTE,
  "upp-ef-coulomb": UP_PH_EF_COULOMB_NOTE,
  "upp-ef-field": UP_PH_EF_FIELD_NOTE,
  "upp-ef-dipole": UP_PH_EF_DIPOLE_NOTE,
  "upp-ef-gauss": UP_PH_EF_GAUSS_NOTE,
  "upp-ef-applications": UP_PH_EF_APPLICATIONS_NOTE,
};

export const UP_PH_EF_SLUGS = Object.keys(UP_PH_EF_NOTES);
