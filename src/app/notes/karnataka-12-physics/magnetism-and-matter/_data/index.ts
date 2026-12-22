import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_MM_DIPOLE_NOTE } from "./dipole";
import { KA_PH_MM_GAUSS_NOTE } from "./gauss";
import { KA_PH_MM_INTENSITY_NOTE } from "./intensity";
import { KA_PH_MM_MATERIALS_NOTE } from "./materials";

export { KA_PH_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/magnetism-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-mm-` here and `kapmm-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_MM_NOTES: Record<string, SubtopicNote> = {
  "kap-mm-dipole": KA_PH_MM_DIPOLE_NOTE,
  "kap-mm-gauss": KA_PH_MM_GAUSS_NOTE,
  "kap-mm-intensity": KA_PH_MM_INTENSITY_NOTE,
  "kap-mm-materials": KA_PH_MM_MATERIALS_NOTE,
};

export const KA_PH_MM_SLUGS = Object.keys(KA_PH_MM_NOTES);
