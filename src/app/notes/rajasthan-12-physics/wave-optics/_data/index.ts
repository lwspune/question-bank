import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_WO_HUYGENS_NOTE } from "./huygens";
import { RJ_PH_WO_PLANE_NOTE } from "./plane";
import { RJ_PH_WO_INTERFERENCE_NOTE } from "./interference";
import { RJ_PH_WO_DIFFRACTION_NOTE } from "./diffraction";
import { RJ_PH_WO_POLARISATION_NOTE } from "./polarisation";

export { RJ_PH_WO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/wave-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-wo-` here and `rjpwo-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_WO_NOTES: Record<string, SubtopicNote> = {
  "rjp-wo-huygens": RJ_PH_WO_HUYGENS_NOTE,
  "rjp-wo-plane": RJ_PH_WO_PLANE_NOTE,
  "rjp-wo-interference": RJ_PH_WO_INTERFERENCE_NOTE,
  "rjp-wo-diffraction": RJ_PH_WO_DIFFRACTION_NOTE,
  "rjp-wo-polarisation": RJ_PH_WO_POLARISATION_NOTE,
};

export const RJ_PH_WO_SLUGS = Object.keys(RJ_PH_WO_NOTES);
