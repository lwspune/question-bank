import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_EL_CURRENT_NOTE } from "./current";
import { CT_SC_EL_POTENTIAL_NOTE } from "./potential";
import { CT_SC_EL_OHM_NOTE } from "./ohm";
import { CT_SC_EL_RESISTIVITY_NOTE } from "./resistivity";
import { CT_SC_EL_COMBINATIONS_NOTE } from "./combinations";
import { CT_SC_EL_HEATING_NOTE } from "./heating";
import { CT_SC_EL_POWER_NOTE } from "./power";

export { CT_SC_EL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-el-` here and `ctsel-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_EL_NOTES: Record<string, SubtopicNote> = {
  "cts-el-current": CT_SC_EL_CURRENT_NOTE,
  "cts-el-potential": CT_SC_EL_POTENTIAL_NOTE,
  "cts-el-ohm": CT_SC_EL_OHM_NOTE,
  "cts-el-resistivity": CT_SC_EL_RESISTIVITY_NOTE,
  "cts-el-combinations": CT_SC_EL_COMBINATIONS_NOTE,
  "cts-el-heating": CT_SC_EL_HEATING_NOTE,
  "cts-el-power": CT_SC_EL_POWER_NOTE,
};

export const CT_SC_EL_SLUGS = Object.keys(CT_SC_EL_NOTES);
