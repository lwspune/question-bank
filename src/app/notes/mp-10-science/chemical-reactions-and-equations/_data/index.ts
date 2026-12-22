import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_CR_EQUATIONS_NOTE } from "./equations";
import { MT_SC_CR_COMBINATION_NOTE } from "./combination";
import { MT_SC_CR_DISPLACEMENT_NOTE } from "./displacement";
import { MT_SC_CR_CORROSION_NOTE } from "./corrosion";

export { MT_SC_CR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/chemical-reactions-and-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-cr-` here and `mtscr-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_CR_NOTES: Record<string, SubtopicNote> = {
  "mts-cr-equations": MT_SC_CR_EQUATIONS_NOTE,
  "mts-cr-combination": MT_SC_CR_COMBINATION_NOTE,
  "mts-cr-displacement": MT_SC_CR_DISPLACEMENT_NOTE,
  "mts-cr-corrosion": MT_SC_CR_CORROSION_NOTE,
};

export const MT_SC_CR_SLUGS = Object.keys(MT_SC_CR_NOTES);
