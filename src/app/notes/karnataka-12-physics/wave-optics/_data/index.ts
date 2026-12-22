import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_WO_HUYGENS_NOTE } from "./huygens";
import { KA_PH_WO_PLANE_NOTE } from "./plane";
import { KA_PH_WO_INTERFERENCE_NOTE } from "./interference";
import { KA_PH_WO_DIFFRACTION_NOTE } from "./diffraction";
import { KA_PH_WO_POLARISATION_NOTE } from "./polarisation";

export { KA_PH_WO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/wave-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-wo-` here and `kapwo-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_WO_NOTES: Record<string, SubtopicNote> = {
  "kap-wo-huygens": KA_PH_WO_HUYGENS_NOTE,
  "kap-wo-plane": KA_PH_WO_PLANE_NOTE,
  "kap-wo-interference": KA_PH_WO_INTERFERENCE_NOTE,
  "kap-wo-diffraction": KA_PH_WO_DIFFRACTION_NOTE,
  "kap-wo-polarisation": KA_PH_WO_POLARISATION_NOTE,
};

export const KA_PH_WO_SLUGS = Object.keys(KA_PH_WO_NOTES);
