import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_WO_INTERFERENCE_NOTE } from "./interference";
import { KEP_WO_YDSE_NOTE } from "./ydse";
import { KEP_WO_DIFFRACTION_NOTE } from "./diffraction";
import { KEP_WO_POLAR_NOTE } from "./polar";

export { KEP_WO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/wave-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-wo-` here and `kepwo-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_WO_NOTES: Record<string, SubtopicNote> = {
  "kep-wo-interference": KEP_WO_INTERFERENCE_NOTE,
  "kep-wo-ydse": KEP_WO_YDSE_NOTE,
  "kep-wo-diffraction": KEP_WO_DIFFRACTION_NOTE,
  "kep-wo-polar": KEP_WO_POLAR_NOTE,
};

export const KEP_WO_SLUGS = Object.keys(KEP_WO_NOTES);
