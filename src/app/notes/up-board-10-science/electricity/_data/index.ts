import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_EL_CURRENT_NOTE } from "./current";
import { UT_SC_EL_POTENTIAL_NOTE } from "./potential";
import { UT_SC_EL_OHM_NOTE } from "./ohm";
import { UT_SC_EL_RESISTIVITY_NOTE } from "./resistivity";
import { UT_SC_EL_COMBINATIONS_NOTE } from "./combinations";
import { UT_SC_EL_HEATING_NOTE } from "./heating";
import { UT_SC_EL_POWER_NOTE } from "./power";

export { UT_SC_EL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-el-` here and `utsel-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_EL_NOTES: Record<string, SubtopicNote> = {
  "uts-el-current": UT_SC_EL_CURRENT_NOTE,
  "uts-el-potential": UT_SC_EL_POTENTIAL_NOTE,
  "uts-el-ohm": UT_SC_EL_OHM_NOTE,
  "uts-el-resistivity": UT_SC_EL_RESISTIVITY_NOTE,
  "uts-el-combinations": UT_SC_EL_COMBINATIONS_NOTE,
  "uts-el-heating": UT_SC_EL_HEATING_NOTE,
  "uts-el-power": UT_SC_EL_POWER_NOTE,
};

export const UT_SC_EL_SLUGS = Object.keys(UT_SC_EL_NOTES);
