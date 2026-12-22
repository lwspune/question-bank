import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_AC_RESISTOR_NOTE } from "./resistor";
import { MP_PH_AC_REACTANCE_NOTE } from "./reactance";
import { MP_PH_AC_LCR_NOTE } from "./lcr";
import { MP_PH_AC_POWER_NOTE } from "./power";
import { MP_PH_AC_TRANSFORMER_NOTE } from "./transformer";

export { MP_PH_AC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/alternating-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-ac-` here and `mppac-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_AC_NOTES: Record<string, SubtopicNote> = {
  "mpp-ac-resistor": MP_PH_AC_RESISTOR_NOTE,
  "mpp-ac-reactance": MP_PH_AC_REACTANCE_NOTE,
  "mpp-ac-lcr": MP_PH_AC_LCR_NOTE,
  "mpp-ac-power": MP_PH_AC_POWER_NOTE,
  "mpp-ac-transformer": MP_PH_AC_TRANSFORMER_NOTE,
};

export const MP_PH_AC_SLUGS = Object.keys(MP_PH_AC_NOTES);
