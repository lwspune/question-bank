import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_WO_HUYGENS_NOTE } from "./huygens";
import { BH_PH_WO_PLANE_NOTE } from "./plane";
import { BH_PH_WO_INTERFERENCE_NOTE } from "./interference";
import { BH_PH_WO_DIFFRACTION_NOTE } from "./diffraction";
import { BH_PH_WO_POLARISATION_NOTE } from "./polarisation";

export { BH_PH_WO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/wave-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-wo-` here and `bhpwo-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_WO_NOTES: Record<string, SubtopicNote> = {
  "bhp-wo-huygens": BH_PH_WO_HUYGENS_NOTE,
  "bhp-wo-plane": BH_PH_WO_PLANE_NOTE,
  "bhp-wo-interference": BH_PH_WO_INTERFERENCE_NOTE,
  "bhp-wo-diffraction": BH_PH_WO_DIFFRACTION_NOTE,
  "bhp-wo-polarisation": BH_PH_WO_POLARISATION_NOTE,
};

export const BH_PH_WO_SLUGS = Object.keys(BH_PH_WO_NOTES);
