import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_ME_FIELD_LINES_NOTE } from "./field-lines";
import { UT_SC_ME_STRAIGHT_WIRE_NOTE } from "./straight-wire";
import { UT_SC_ME_SOLENOID_NOTE } from "./solenoid";
import { UT_SC_ME_FORCE_NOTE } from "./force";
import { UT_SC_ME_INDUCTION_NOTE } from "./induction";
import { UT_SC_ME_DOMESTIC_NOTE } from "./domestic";

export { UT_SC_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/magnetic-effects-of-electric-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-me-` here and `utsme-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_ME_NOTES: Record<string, SubtopicNote> = {
  "uts-me-field-lines": UT_SC_ME_FIELD_LINES_NOTE,
  "uts-me-straight-wire": UT_SC_ME_STRAIGHT_WIRE_NOTE,
  "uts-me-solenoid": UT_SC_ME_SOLENOID_NOTE,
  "uts-me-force": UT_SC_ME_FORCE_NOTE,
  "uts-me-induction": UT_SC_ME_INDUCTION_NOTE,
  "uts-me-domestic": UT_SC_ME_DOMESTIC_NOTE,
};

export const UT_SC_ME_SLUGS = Object.keys(UT_SC_ME_NOTES);
