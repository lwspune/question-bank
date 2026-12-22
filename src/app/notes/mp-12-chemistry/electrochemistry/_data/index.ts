import type { SubtopicNote } from "@/app/notes/_types";
import { MP_CH_EC_GALVANIC_NOTE } from "./galvanic";
import { MP_CH_EC_NERNST_NOTE } from "./nernst";
import { MP_CH_EC_CONDUCTANCE_NOTE } from "./conductance";
import { MP_CH_EC_ELECTROLYSIS_NOTE } from "./electrolysis";
import { MP_CH_EC_FUELCELLS_NOTE } from "./fuelcells";
import { MP_CH_EC_CORROSION_NOTE } from "./corrosion";

export { MP_CH_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-chemistry/electrochemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpc-ec-` here and `mpcec-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_CH_EC_NOTES: Record<string, SubtopicNote> = {
  "mpc-ec-galvanic": MP_CH_EC_GALVANIC_NOTE,
  "mpc-ec-nernst": MP_CH_EC_NERNST_NOTE,
  "mpc-ec-conductance": MP_CH_EC_CONDUCTANCE_NOTE,
  "mpc-ec-electrolysis": MP_CH_EC_ELECTROLYSIS_NOTE,
  "mpc-ec-fuelcells": MP_CH_EC_FUELCELLS_NOTE,
  "mpc-ec-corrosion": MP_CH_EC_CORROSION_NOTE,
};

export const MP_CH_EC_SLUGS = Object.keys(MP_CH_EC_NOTES);
