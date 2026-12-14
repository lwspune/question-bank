import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_CR_EQUATIONS_NOTE } from "./equations";
import { CT_SC_CR_COMBINATION_NOTE } from "./combination";
import { CT_SC_CR_DISPLACEMENT_NOTE } from "./displacement";
import { CT_SC_CR_REDOX_NOTE } from "./redox";
import { CT_SC_CR_CORROSION_NOTE } from "./corrosion";

export { CT_SC_CR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/chemical-reactions-and-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-cr-` here and `ctscr-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_CR_NOTES: Record<string, SubtopicNote> = {
  "cts-cr-equations": CT_SC_CR_EQUATIONS_NOTE,
  "cts-cr-combination": CT_SC_CR_COMBINATION_NOTE,
  "cts-cr-displacement": CT_SC_CR_DISPLACEMENT_NOTE,
  "cts-cr-redox": CT_SC_CR_REDOX_NOTE,
  "cts-cr-corrosion": CT_SC_CR_CORROSION_NOTE,
};

export const CT_SC_CR_SLUGS = Object.keys(CT_SC_CR_NOTES);
