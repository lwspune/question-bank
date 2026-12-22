import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_IN_INVERSE_NOTE } from "./inverse";
import { MP_MA_IN_TRIG_NOTE } from "./trig";
import { MP_MA_IN_PARTICULAR_NOTE } from "./particular";
import { MP_MA_IN_PARTS_NOTE } from "./parts";
import { MP_MA_IN_FUNDAMENTAL_NOTE } from "./fundamental";
import { MP_MA_IN_PROPERTIES_NOTE } from "./properties";

export { MP_MA_IN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-in-` here and `mpmin-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_IN_NOTES: Record<string, SubtopicNote> = {
  "mpm-in-inverse": MP_MA_IN_INVERSE_NOTE,
  "mpm-in-trig": MP_MA_IN_TRIG_NOTE,
  "mpm-in-particular": MP_MA_IN_PARTICULAR_NOTE,
  "mpm-in-parts": MP_MA_IN_PARTS_NOTE,
  "mpm-in-fundamental": MP_MA_IN_FUNDAMENTAL_NOTE,
  "mpm-in-properties": MP_MA_IN_PROPERTIES_NOTE,
};

export const MP_MA_IN_SLUGS = Object.keys(MP_MA_IN_NOTES);
