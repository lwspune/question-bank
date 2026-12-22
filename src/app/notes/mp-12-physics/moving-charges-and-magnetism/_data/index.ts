import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_MC_FORCE_NOTE } from "./force";
import { MP_PH_MC_BIOT_NOTE } from "./biot";
import { MP_PH_MC_AMPERE_NOTE } from "./ampere";
import { MP_PH_MC_GALVANOMETER_NOTE } from "./galvanometer";

export { MP_PH_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/moving-charges-and-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-mc-` here and `mppmc-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_MC_NOTES: Record<string, SubtopicNote> = {
  "mpp-mc-force": MP_PH_MC_FORCE_NOTE,
  "mpp-mc-biot": MP_PH_MC_BIOT_NOTE,
  "mpp-mc-ampere": MP_PH_MC_AMPERE_NOTE,
  "mpp-mc-galvanometer": MP_PH_MC_GALVANOMETER_NOTE,
};

export const MP_PH_MC_SLUGS = Object.keys(MP_PH_MC_NOTES);
