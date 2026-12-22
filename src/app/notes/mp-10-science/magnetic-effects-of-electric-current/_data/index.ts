import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_ME_FIELD_LINES_NOTE } from "./field-lines";
import { MT_SC_ME_STRAIGHT_WIRE_NOTE } from "./straight-wire";
import { MT_SC_ME_SOLENOID_NOTE } from "./solenoid";
import { MT_SC_ME_FORCE_NOTE } from "./force";
import { MT_SC_ME_MOTOR_NOTE } from "./motor";
import { MT_SC_ME_INDUCTION_NOTE } from "./induction";
import { MT_SC_ME_GENERATOR_NOTE } from "./generator";
import { MT_SC_ME_DOMESTIC_NOTE } from "./domestic";

export { MT_SC_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/magnetic-effects-of-electric-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-me-` here and `mtsme-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_ME_NOTES: Record<string, SubtopicNote> = {
  "mts-me-field-lines": MT_SC_ME_FIELD_LINES_NOTE,
  "mts-me-straight-wire": MT_SC_ME_STRAIGHT_WIRE_NOTE,
  "mts-me-solenoid": MT_SC_ME_SOLENOID_NOTE,
  "mts-me-force": MT_SC_ME_FORCE_NOTE,
  "mts-me-motor": MT_SC_ME_MOTOR_NOTE,
  "mts-me-induction": MT_SC_ME_INDUCTION_NOTE,
  "mts-me-generator": MT_SC_ME_GENERATOR_NOTE,
  "mts-me-domestic": MT_SC_ME_DOMESTIC_NOTE,
};

export const MT_SC_ME_SLUGS = Object.keys(MT_SC_ME_NOTES);
