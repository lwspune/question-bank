import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_SE_BANDS_NOTE } from "./bands";
import { BH_PH_SE_DOPING_NOTE } from "./doping";
import { BH_PH_SE_RECTIFIER_NOTE } from "./rectifier";
import { BH_PH_SE_SPECIAL_NOTE } from "./special";
import { BH_PH_SE_TRANSISTOR_NOTE } from "./transistor";
import { BH_PH_SE_GATES_NOTE } from "./gates";

export { BH_PH_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/semiconductor-electronics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-se-` here and `bhpse-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_SE_NOTES: Record<string, SubtopicNote> = {
  "bhp-se-bands": BH_PH_SE_BANDS_NOTE,
  "bhp-se-doping": BH_PH_SE_DOPING_NOTE,
  "bhp-se-rectifier": BH_PH_SE_RECTIFIER_NOTE,
  "bhp-se-special": BH_PH_SE_SPECIAL_NOTE,
  "bhp-se-transistor": BH_PH_SE_TRANSISTOR_NOTE,
  "bhp-se-gates": BH_PH_SE_GATES_NOTE,
};

export const BH_PH_SE_SLUGS = Object.keys(BH_PH_SE_NOTES);
