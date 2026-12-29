import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_ES_COULOMB_NOTE } from "./coulomb";
import { KEP_ES_FIELD_NOTE } from "./field";
import { KEP_ES_DIPOLE_NOTE } from "./dipole";
import { KEP_ES_POTENTIAL_NOTE } from "./potential";
import { KEP_ES_CAPACITOR_NOTE } from "./capacitor";

export { KEP_ES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/electrostatics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-es-` here and `kepes-` on concept slugs.
 *
 * 5 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_ES_NOTES: Record<string, SubtopicNote> = {
  "kep-es-coulomb": KEP_ES_COULOMB_NOTE,
  "kep-es-field": KEP_ES_FIELD_NOTE,
  "kep-es-dipole": KEP_ES_DIPOLE_NOTE,
  "kep-es-potential": KEP_ES_POTENTIAL_NOTE,
  "kep-es-capacitor": KEP_ES_CAPACITOR_NOTE,
};

export const KEP_ES_SLUGS = Object.keys(KEP_ES_NOTES);
