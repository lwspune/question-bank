import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_AC_RESISTOR_NOTE } from "./resistor";
import { RJ_PH_AC_REACTANCE_NOTE } from "./reactance";
import { RJ_PH_AC_LCR_NOTE } from "./lcr";
import { RJ_PH_AC_POWER_NOTE } from "./power";
import { RJ_PH_AC_TRANSFORMER_NOTE } from "./transformer";

export { RJ_PH_AC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/alternating-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-ac-` here and `rjpac-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_AC_NOTES: Record<string, SubtopicNote> = {
  "rjp-ac-resistor": RJ_PH_AC_RESISTOR_NOTE,
  "rjp-ac-reactance": RJ_PH_AC_REACTANCE_NOTE,
  "rjp-ac-lcr": RJ_PH_AC_LCR_NOTE,
  "rjp-ac-power": RJ_PH_AC_POWER_NOTE,
  "rjp-ac-transformer": RJ_PH_AC_TRANSFORMER_NOTE,
};

export const RJ_PH_AC_SLUGS = Object.keys(RJ_PH_AC_NOTES);
