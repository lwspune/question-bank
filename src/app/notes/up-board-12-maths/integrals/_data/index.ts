import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_IN_INVERSE_NOTE } from "./inverse";
import { UP_MA_IN_SUBSTITUTION_NOTE } from "./substitution";
import { UP_MA_IN_TRIG_NOTE } from "./trig";
import { UP_MA_IN_PARTICULAR_NOTE } from "./particular";
import { UP_MA_IN_PARTIAL_NOTE } from "./partial";
import { UP_MA_IN_PARTS_NOTE } from "./parts";
import { UP_MA_IN_SPECIAL_NOTE } from "./special";
import { UP_MA_IN_LIMIT_NOTE } from "./limit";
import { UP_MA_IN_FUNDAMENTAL_NOTE } from "./fundamental";
import { UP_MA_IN_DEFSUB_NOTE } from "./defsub";
import { UP_MA_IN_PROPERTIES_NOTE } from "./properties";

export { UP_MA_IN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-in-` here and `upmin-` on concept slugs.
 *
 * 11 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_IN_NOTES: Record<string, SubtopicNote> = {
  "upm-in-inverse": UP_MA_IN_INVERSE_NOTE,
  "upm-in-substitution": UP_MA_IN_SUBSTITUTION_NOTE,
  "upm-in-trig": UP_MA_IN_TRIG_NOTE,
  "upm-in-particular": UP_MA_IN_PARTICULAR_NOTE,
  "upm-in-partial": UP_MA_IN_PARTIAL_NOTE,
  "upm-in-parts": UP_MA_IN_PARTS_NOTE,
  "upm-in-special": UP_MA_IN_SPECIAL_NOTE,
  "upm-in-limit": UP_MA_IN_LIMIT_NOTE,
  "upm-in-fundamental": UP_MA_IN_FUNDAMENTAL_NOTE,
  "upm-in-defsub": UP_MA_IN_DEFSUB_NOTE,
  "upm-in-properties": UP_MA_IN_PROPERTIES_NOTE,
};

export const UP_MA_IN_SLUGS = Object.keys(UP_MA_IN_NOTES);
