import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_MM_DIPOLE_NOTE } from "./dipole";
import { MP_PH_MM_FLUX_NOTE } from "./flux";
import { MP_PH_MM_PERMEABILITY_NOTE } from "./permeability";
import { MP_PH_MM_SUBSTANCES_NOTE } from "./substances";

export { MP_PH_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/magnetism-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-mm-` here and `mppmm-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_MM_NOTES: Record<string, SubtopicNote> = {
  "mpp-mm-dipole": MP_PH_MM_DIPOLE_NOTE,
  "mpp-mm-flux": MP_PH_MM_FLUX_NOTE,
  "mpp-mm-permeability": MP_PH_MM_PERMEABILITY_NOTE,
  "mpp-mm-substances": MP_PH_MM_SUBSTANCES_NOTE,
};

export const MP_PH_MM_SLUGS = Object.keys(MP_PH_MM_NOTES);
