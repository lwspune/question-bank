import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_EL_CIRCUITS_NOTE } from "./circuits";
import { KT_SC_EL_OHM_NOTE } from "./ohm";
import { KT_SC_EL_RESISTIVITY_NOTE } from "./resistivity";
import { KT_SC_EL_COMBINATIONS_NOTE } from "./combinations";
import { KT_SC_EL_HEATING_NOTE } from "./heating";
import { KT_SC_EL_POWER_NOTE } from "./power";

export { KT_SC_EL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-el-` here and `ktsel-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_EL_NOTES: Record<string, SubtopicNote> = {
  "kts-el-circuits": KT_SC_EL_CIRCUITS_NOTE,
  "kts-el-ohm": KT_SC_EL_OHM_NOTE,
  "kts-el-resistivity": KT_SC_EL_RESISTIVITY_NOTE,
  "kts-el-combinations": KT_SC_EL_COMBINATIONS_NOTE,
  "kts-el-heating": KT_SC_EL_HEATING_NOTE,
  "kts-el-power": KT_SC_EL_POWER_NOTE,
};

export const KT_SC_EL_SLUGS = Object.keys(KT_SC_EL_NOTES);
