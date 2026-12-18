import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_WO_HUYGENS_NOTE } from "./huygens";
import { UP_PH_WO_REFRACTION_NOTE } from "./refraction";
import { UP_PH_WO_INTERFERENCE_NOTE } from "./interference";
import { UP_PH_WO_DIFFRACTION_NOTE } from "./diffraction";
import { UP_PH_WO_POLARISATION_NOTE } from "./polarisation";

export { UP_PH_WO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/wave-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-wo-` here and `uppwo-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_WO_NOTES: Record<string, SubtopicNote> = {
  "upp-wo-huygens": UP_PH_WO_HUYGENS_NOTE,
  "upp-wo-refraction": UP_PH_WO_REFRACTION_NOTE,
  "upp-wo-interference": UP_PH_WO_INTERFERENCE_NOTE,
  "upp-wo-diffraction": UP_PH_WO_DIFFRACTION_NOTE,
  "upp-wo-polarisation": UP_PH_WO_POLARISATION_NOTE,
};

export const UP_PH_WO_SLUGS = Object.keys(UP_PH_WO_NOTES);
