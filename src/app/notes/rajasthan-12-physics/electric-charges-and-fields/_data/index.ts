import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_EF_COULOMB_NOTE } from "./coulomb";
import { RJ_PH_EF_FIELD_NOTE } from "./field";
import { RJ_PH_EF_DIPOLE_NOTE } from "./dipole";
import { RJ_PH_EF_GAUSS_NOTE } from "./gauss";
import { RJ_PH_EF_APPLICATIONS_NOTE } from "./applications";

export { RJ_PH_EF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/electric-charges-and-fields/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-ef-` here and `rjpef-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_EF_NOTES: Record<string, SubtopicNote> = {
  "rjp-ef-coulomb": RJ_PH_EF_COULOMB_NOTE,
  "rjp-ef-field": RJ_PH_EF_FIELD_NOTE,
  "rjp-ef-dipole": RJ_PH_EF_DIPOLE_NOTE,
  "rjp-ef-gauss": RJ_PH_EF_GAUSS_NOTE,
  "rjp-ef-applications": RJ_PH_EF_APPLICATIONS_NOTE,
};

export const RJ_PH_EF_SLUGS = Object.keys(RJ_PH_EF_NOTES);
