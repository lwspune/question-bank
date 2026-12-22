import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_EL_CURRENT_NOTE } from "./current";
import { MT_SC_EL_POTENTIAL_NOTE } from "./potential";
import { MT_SC_EL_RESISTIVITY_NOTE } from "./resistivity";
import { MT_SC_EL_POWER_NOTE } from "./power";

export { MT_SC_EL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-el-` here and `mtsel-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_EL_NOTES: Record<string, SubtopicNote> = {
  "mts-el-current": MT_SC_EL_CURRENT_NOTE,
  "mts-el-potential": MT_SC_EL_POTENTIAL_NOTE,
  "mts-el-resistivity": MT_SC_EL_RESISTIVITY_NOTE,
  "mts-el-power": MT_SC_EL_POWER_NOTE,
};

export const MT_SC_EL_SLUGS = Object.keys(MT_SC_EL_NOTES);
