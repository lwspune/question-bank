import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_RF_TYPES_NOTE } from "./types";
import { MP_MA_RF_EQUIVALENCE_NOTE } from "./equivalence";
import { MP_MA_RF_ONTO_NOTE } from "./onto";
import { MP_MA_RF_INVERTIBLE_NOTE } from "./invertible";

export { MP_MA_RF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/relations-and-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-rf-` here and `mpmrf-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_RF_NOTES: Record<string, SubtopicNote> = {
  "mpm-rf-types": MP_MA_RF_TYPES_NOTE,
  "mpm-rf-equivalence": MP_MA_RF_EQUIVALENCE_NOTE,
  "mpm-rf-onto": MP_MA_RF_ONTO_NOTE,
  "mpm-rf-invertible": MP_MA_RF_INVERTIBLE_NOTE,
};

export const MP_MA_RF_SLUGS = Object.keys(MP_MA_RF_NOTES);
