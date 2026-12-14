import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_ME_FIELD_LINES_NOTE } from "./field-lines";
import { CT_SC_ME_STRAIGHT_WIRE_NOTE } from "./straight-wire";
import { CT_SC_ME_SOLENOID_NOTE } from "./solenoid";
import { CT_SC_ME_FORCE_NOTE } from "./force";
import { CT_SC_ME_DOMESTIC_NOTE } from "./domestic";

export { CT_SC_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/magnetic-effects-of-electric-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-me-` here and `ctsme-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_ME_NOTES: Record<string, SubtopicNote> = {
  "cts-me-field-lines": CT_SC_ME_FIELD_LINES_NOTE,
  "cts-me-straight-wire": CT_SC_ME_STRAIGHT_WIRE_NOTE,
  "cts-me-solenoid": CT_SC_ME_SOLENOID_NOTE,
  "cts-me-force": CT_SC_ME_FORCE_NOTE,
  "cts-me-domestic": CT_SC_ME_DOMESTIC_NOTE,
};

export const CT_SC_ME_SLUGS = Object.keys(CT_SC_ME_NOTES);
