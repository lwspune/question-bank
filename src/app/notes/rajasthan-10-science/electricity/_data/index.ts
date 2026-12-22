import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_EL_CURRENT_NOTE } from "./current";
import { RT_SC_EL_POTENTIAL_NOTE } from "./potential";
import { RT_SC_EL_OHM_NOTE } from "./ohm";
import { RT_SC_EL_RESISTIVITY_NOTE } from "./resistivity";
import { RT_SC_EL_COMBINATIONS_NOTE } from "./combinations";
import { RT_SC_EL_HEATING_NOTE } from "./heating";
import { RT_SC_EL_POWER_NOTE } from "./power";

export { RT_SC_EL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-el-` here and `rtsel-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_EL_NOTES: Record<string, SubtopicNote> = {
  "rts-el-current": RT_SC_EL_CURRENT_NOTE,
  "rts-el-potential": RT_SC_EL_POTENTIAL_NOTE,
  "rts-el-ohm": RT_SC_EL_OHM_NOTE,
  "rts-el-resistivity": RT_SC_EL_RESISTIVITY_NOTE,
  "rts-el-combinations": RT_SC_EL_COMBINATIONS_NOTE,
  "rts-el-heating": RT_SC_EL_HEATING_NOTE,
  "rts-el-power": RT_SC_EL_POWER_NOTE,
};

export const RT_SC_EL_SLUGS = Object.keys(RT_SC_EL_NOTES);
