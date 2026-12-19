import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_AC_RESISTOR_NOTE } from "./resistor";
import { BH_PH_AC_REACTANCE_NOTE } from "./reactance";
import { BH_PH_AC_LCR_NOTE } from "./lcr";
import { BH_PH_AC_POWER_NOTE } from "./power";
import { BH_PH_AC_TRANSFORMER_NOTE } from "./transformer";

export { BH_PH_AC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/alternating-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-ac-` here and `bhpac-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_AC_NOTES: Record<string, SubtopicNote> = {
  "bhp-ac-resistor": BH_PH_AC_RESISTOR_NOTE,
  "bhp-ac-reactance": BH_PH_AC_REACTANCE_NOTE,
  "bhp-ac-lcr": BH_PH_AC_LCR_NOTE,
  "bhp-ac-power": BH_PH_AC_POWER_NOTE,
  "bhp-ac-transformer": BH_PH_AC_TRANSFORMER_NOTE,
};

export const BH_PH_AC_SLUGS = Object.keys(BH_PH_AC_NOTES);
