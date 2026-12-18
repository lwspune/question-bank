import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_CR_EQUATIONS_NOTE } from "./equations";
import { UT_SC_CR_COMBINATION_NOTE } from "./combination";
import { UT_SC_CR_DISPLACEMENT_NOTE } from "./displacement";
import { UT_SC_CR_REDOX_NOTE } from "./redox";
import { UT_SC_CR_CORROSION_NOTE } from "./corrosion";

export { UT_SC_CR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/chemical-reactions-and-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-cr-` here and `utscr-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_CR_NOTES: Record<string, SubtopicNote> = {
  "uts-cr-equations": UT_SC_CR_EQUATIONS_NOTE,
  "uts-cr-combination": UT_SC_CR_COMBINATION_NOTE,
  "uts-cr-displacement": UT_SC_CR_DISPLACEMENT_NOTE,
  "uts-cr-redox": UT_SC_CR_REDOX_NOTE,
  "uts-cr-corrosion": UT_SC_CR_CORROSION_NOTE,
};

export const UT_SC_CR_SLUGS = Object.keys(UT_SC_CR_NOTES);
