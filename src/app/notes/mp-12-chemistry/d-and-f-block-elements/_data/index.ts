import type { SubtopicNote } from "@/app/notes/_types";
import { MP_CH_DF_POSITION_NOTE } from "./position";
import { MP_CH_DF_CONFIGURATIONS_NOTE } from "./configurations";
import { MP_CH_DF_GENERAL_NOTE } from "./general";
import { MP_CH_DF_COMPOUNDS_NOTE } from "./compounds";
import { MP_CH_DF_LANTHANOIDS_NOTE } from "./lanthanoids";
import { MP_CH_DF_ACTINOIDS_NOTE } from "./actinoids";
import { MP_CH_DF_APPLICATIONS_NOTE } from "./applications";

export { MP_CH_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-chemistry/d-and-f-block-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpc-df-` here and `mpcdf-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_CH_DF_NOTES: Record<string, SubtopicNote> = {
  "mpc-df-position": MP_CH_DF_POSITION_NOTE,
  "mpc-df-configurations": MP_CH_DF_CONFIGURATIONS_NOTE,
  "mpc-df-general": MP_CH_DF_GENERAL_NOTE,
  "mpc-df-compounds": MP_CH_DF_COMPOUNDS_NOTE,
  "mpc-df-lanthanoids": MP_CH_DF_LANTHANOIDS_NOTE,
  "mpc-df-actinoids": MP_CH_DF_ACTINOIDS_NOTE,
  "mpc-df-applications": MP_CH_DF_APPLICATIONS_NOTE,
};

export const MP_CH_DF_SLUGS = Object.keys(MP_CH_DF_NOTES);
