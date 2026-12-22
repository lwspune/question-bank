import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_IN_INVERSE_NOTE } from "./inverse";
import { RJ_MA_IN_TRIG_NOTE } from "./trig";
import { RJ_MA_IN_PARTICULAR_NOTE } from "./particular";
import { RJ_MA_IN_SPECIAL_NOTE } from "./special";
import { RJ_MA_IN_PARTIAL_NOTE } from "./partial";
import { RJ_MA_IN_PARTS_NOTE } from "./parts";
import { RJ_MA_IN_FUNDAMENTAL_NOTE } from "./fundamental";
import { RJ_MA_IN_PROPERTIES_NOTE } from "./properties";

export { RJ_MA_IN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-in-` here and `rjmin-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_IN_NOTES: Record<string, SubtopicNote> = {
  "rjm-in-inverse": RJ_MA_IN_INVERSE_NOTE,
  "rjm-in-trig": RJ_MA_IN_TRIG_NOTE,
  "rjm-in-particular": RJ_MA_IN_PARTICULAR_NOTE,
  "rjm-in-special": RJ_MA_IN_SPECIAL_NOTE,
  "rjm-in-partial": RJ_MA_IN_PARTIAL_NOTE,
  "rjm-in-parts": RJ_MA_IN_PARTS_NOTE,
  "rjm-in-fundamental": RJ_MA_IN_FUNDAMENTAL_NOTE,
  "rjm-in-properties": RJ_MA_IN_PROPERTIES_NOTE,
};

export const RJ_MA_IN_SLUGS = Object.keys(RJ_MA_IN_NOTES);
