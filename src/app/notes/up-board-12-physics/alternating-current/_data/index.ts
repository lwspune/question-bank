import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_AC_RESISTOR_NOTE } from "./resistor";
import { UP_PH_AC_REACTANCE_NOTE } from "./reactance";
import { UP_PH_AC_LCR_NOTE } from "./lcr";
import { UP_PH_AC_POWER_NOTE } from "./power";
import { UP_PH_AC_TRANSFORMER_NOTE } from "./transformer";

export { UP_PH_AC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/alternating-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-ac-` here and `uppac-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_AC_NOTES: Record<string, SubtopicNote> = {
  "upp-ac-resistor": UP_PH_AC_RESISTOR_NOTE,
  "upp-ac-reactance": UP_PH_AC_REACTANCE_NOTE,
  "upp-ac-lcr": UP_PH_AC_LCR_NOTE,
  "upp-ac-power": UP_PH_AC_POWER_NOTE,
  "upp-ac-transformer": UP_PH_AC_TRANSFORMER_NOTE,
};

export const UP_PH_AC_SLUGS = Object.keys(UP_PH_AC_NOTES);
