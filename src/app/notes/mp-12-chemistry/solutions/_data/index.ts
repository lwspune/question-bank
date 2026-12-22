import type { SubtopicNote } from "@/app/notes/_types";
import { MP_CH_SO_TYPES_NOTE } from "./types";
import { MP_CH_SO_CONCENTRATION_NOTE } from "./concentration";
import { MP_CH_SO_SOLUBILITY_NOTE } from "./solubility";
import { MP_CH_SO_PRESSURE_NOTE } from "./pressure";
import { MP_CH_SO_IDEAL_NOTE } from "./ideal";
import { MP_CH_SO_COLLIGATIVE_NOTE } from "./colligative";
import { MP_CH_SO_ABNORMAL_NOTE } from "./abnormal";

export { MP_CH_SO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-chemistry/solutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpc-so-` here and `mpcso-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_CH_SO_NOTES: Record<string, SubtopicNote> = {
  "mpc-so-types": MP_CH_SO_TYPES_NOTE,
  "mpc-so-concentration": MP_CH_SO_CONCENTRATION_NOTE,
  "mpc-so-solubility": MP_CH_SO_SOLUBILITY_NOTE,
  "mpc-so-pressure": MP_CH_SO_PRESSURE_NOTE,
  "mpc-so-ideal": MP_CH_SO_IDEAL_NOTE,
  "mpc-so-colligative": MP_CH_SO_COLLIGATIVE_NOTE,
  "mpc-so-abnormal": MP_CH_SO_ABNORMAL_NOTE,
};

export const MP_CH_SO_SLUGS = Object.keys(MP_CH_SO_NOTES);
