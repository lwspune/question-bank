import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_AC_RESISTOR_NOTE } from "./resistor";
import { KA_PH_AC_LCR_NOTE } from "./lcr";
import { KA_PH_AC_POWER_NOTE } from "./power";
import { KA_PH_AC_TRANSFORMER_NOTE } from "./transformer";

export { KA_PH_AC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/alternating-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-ac-` here and `kapac-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_AC_NOTES: Record<string, SubtopicNote> = {
  "kap-ac-resistor": KA_PH_AC_RESISTOR_NOTE,
  "kap-ac-lcr": KA_PH_AC_LCR_NOTE,
  "kap-ac-power": KA_PH_AC_POWER_NOTE,
  "kap-ac-transformer": KA_PH_AC_TRANSFORMER_NOTE,
};

export const KA_PH_AC_SLUGS = Object.keys(KA_PH_AC_NOTES);
