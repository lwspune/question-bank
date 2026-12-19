import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_IN_INVERSE_NOTE } from "./inverse";
import { BH_MA_IN_SUBSTITUTION_NOTE } from "./substitution";
import { BH_MA_IN_TRIG_NOTE } from "./trig";
import { BH_MA_IN_PARTICULAR_NOTE } from "./particular";
import { BH_MA_IN_PARTIAL_NOTE } from "./partial";
import { BH_MA_IN_PARTS_NOTE } from "./parts";
import { BH_MA_IN_SPECIAL_NOTE } from "./special";
import { BH_MA_IN_FUNDAMENTAL_NOTE } from "./fundamental";
import { BH_MA_IN_DEFSUB_NOTE } from "./defsub";
import { BH_MA_IN_PROPERTIES_NOTE } from "./properties";

export { BH_MA_IN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-in-` here and `bhmin-` on concept slugs.
 *
 * 10 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_IN_NOTES: Record<string, SubtopicNote> = {
  "bhm-in-inverse": BH_MA_IN_INVERSE_NOTE,
  "bhm-in-substitution": BH_MA_IN_SUBSTITUTION_NOTE,
  "bhm-in-trig": BH_MA_IN_TRIG_NOTE,
  "bhm-in-particular": BH_MA_IN_PARTICULAR_NOTE,
  "bhm-in-partial": BH_MA_IN_PARTIAL_NOTE,
  "bhm-in-parts": BH_MA_IN_PARTS_NOTE,
  "bhm-in-special": BH_MA_IN_SPECIAL_NOTE,
  "bhm-in-fundamental": BH_MA_IN_FUNDAMENTAL_NOTE,
  "bhm-in-defsub": BH_MA_IN_DEFSUB_NOTE,
  "bhm-in-properties": BH_MA_IN_PROPERTIES_NOTE,
};

export const BH_MA_IN_SLUGS = Object.keys(BH_MA_IN_NOTES);
