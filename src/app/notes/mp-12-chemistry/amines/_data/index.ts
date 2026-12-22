import type { SubtopicNote } from "@/app/notes/_types";
import { MP_CH_AM_NOMENCLATURE_NOTE } from "./nomenclature";
import { MP_CH_AM_PREPARATION_NOTE } from "./preparation";
import { MP_CH_AM_PROPERTIES_NOTE } from "./properties";
import { MP_CH_AM_REACTIONS_NOTE } from "./reactions";
import { MP_CH_AM_DIAZOTISATION_NOTE } from "./diazotisation";
import { MP_CH_AM_DIAZONIUM_NOTE } from "./diazonium";

export { MP_CH_AM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-chemistry/amines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpc-am-` here and `mpcam-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_CH_AM_NOTES: Record<string, SubtopicNote> = {
  "mpc-am-nomenclature": MP_CH_AM_NOMENCLATURE_NOTE,
  "mpc-am-preparation": MP_CH_AM_PREPARATION_NOTE,
  "mpc-am-properties": MP_CH_AM_PROPERTIES_NOTE,
  "mpc-am-reactions": MP_CH_AM_REACTIONS_NOTE,
  "mpc-am-diazotisation": MP_CH_AM_DIAZOTISATION_NOTE,
  "mpc-am-diazonium": MP_CH_AM_DIAZONIUM_NOTE,
};

export const MP_CH_AM_SLUGS = Object.keys(MP_CH_AM_NOTES);
