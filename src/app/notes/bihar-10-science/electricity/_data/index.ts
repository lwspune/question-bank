import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_EL_CURRENT_NOTE } from "./current";
import { BT_SC_EL_POTENTIAL_NOTE } from "./potential";
import { BT_SC_EL_OHM_NOTE } from "./ohm";
import { BT_SC_EL_RESISTIVITY_NOTE } from "./resistivity";
import { BT_SC_EL_COMBINATIONS_NOTE } from "./combinations";
import { BT_SC_EL_HEATING_NOTE } from "./heating";
import { BT_SC_EL_POWER_NOTE } from "./power";

export { BT_SC_EL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-el-` here and `btsel-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_EL_NOTES: Record<string, SubtopicNote> = {
  "bts-el-current": BT_SC_EL_CURRENT_NOTE,
  "bts-el-potential": BT_SC_EL_POTENTIAL_NOTE,
  "bts-el-ohm": BT_SC_EL_OHM_NOTE,
  "bts-el-resistivity": BT_SC_EL_RESISTIVITY_NOTE,
  "bts-el-combinations": BT_SC_EL_COMBINATIONS_NOTE,
  "bts-el-heating": BT_SC_EL_HEATING_NOTE,
  "bts-el-power": BT_SC_EL_POWER_NOTE,
};

export const BT_SC_EL_SLUGS = Object.keys(BT_SC_EL_NOTES);
