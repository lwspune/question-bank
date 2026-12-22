import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_SE_BANDS_NOTE } from "./bands";
import { RJ_PH_SE_DOPING_NOTE } from "./doping";
import { RJ_PH_SE_JUNCTION_NOTE } from "./junction";
import { RJ_PH_SE_RECTIFIER_NOTE } from "./rectifier";
import { RJ_PH_SE_SPECIAL_NOTE } from "./special";
import { RJ_PH_SE_TRANSISTOR_NOTE } from "./transistor";
import { RJ_PH_SE_GATES_NOTE } from "./gates";
import { RJ_PH_SE_NANO_NOTE } from "./nano";

export { RJ_PH_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/semiconductor-electronics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-se-` here and `rjpse-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_SE_NOTES: Record<string, SubtopicNote> = {
  "rjp-se-bands": RJ_PH_SE_BANDS_NOTE,
  "rjp-se-doping": RJ_PH_SE_DOPING_NOTE,
  "rjp-se-junction": RJ_PH_SE_JUNCTION_NOTE,
  "rjp-se-rectifier": RJ_PH_SE_RECTIFIER_NOTE,
  "rjp-se-special": RJ_PH_SE_SPECIAL_NOTE,
  "rjp-se-transistor": RJ_PH_SE_TRANSISTOR_NOTE,
  "rjp-se-gates": RJ_PH_SE_GATES_NOTE,
  "rjp-se-nano": RJ_PH_SE_NANO_NOTE,
};

export const RJ_PH_SE_SLUGS = Object.keys(RJ_PH_SE_NOTES);
