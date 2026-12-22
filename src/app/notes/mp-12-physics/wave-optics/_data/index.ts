import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_WO_HUYGENS_NOTE } from "./huygens";
import { MP_PH_WO_PLANE_NOTE } from "./plane";
import { MP_PH_WO_INTERFERENCE_NOTE } from "./interference";
import { MP_PH_WO_DIFFRACTION_NOTE } from "./diffraction";
import { MP_PH_WO_POLARISATION_NOTE } from "./polarisation";

export { MP_PH_WO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/wave-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-wo-` here and `mppwo-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_WO_NOTES: Record<string, SubtopicNote> = {
  "mpp-wo-huygens": MP_PH_WO_HUYGENS_NOTE,
  "mpp-wo-plane": MP_PH_WO_PLANE_NOTE,
  "mpp-wo-interference": MP_PH_WO_INTERFERENCE_NOTE,
  "mpp-wo-diffraction": MP_PH_WO_DIFFRACTION_NOTE,
  "mpp-wo-polarisation": MP_PH_WO_POLARISATION_NOTE,
};

export const MP_PH_WO_SLUGS = Object.keys(MP_PH_WO_NOTES);
