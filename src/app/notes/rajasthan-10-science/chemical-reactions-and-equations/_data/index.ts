import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_CR_EQUATIONS_NOTE } from "./equations";
import { RT_SC_CR_COMBINATION_NOTE } from "./combination";
import { RT_SC_CR_DISPLACEMENT_NOTE } from "./displacement";
import { RT_SC_CR_REDOX_NOTE } from "./redox";
import { RT_SC_CR_CORROSION_NOTE } from "./corrosion";

export { RT_SC_CR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/chemical-reactions-and-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-cr-` here and `rtscr-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_CR_NOTES: Record<string, SubtopicNote> = {
  "rts-cr-equations": RT_SC_CR_EQUATIONS_NOTE,
  "rts-cr-combination": RT_SC_CR_COMBINATION_NOTE,
  "rts-cr-displacement": RT_SC_CR_DISPLACEMENT_NOTE,
  "rts-cr-redox": RT_SC_CR_REDOX_NOTE,
  "rts-cr-corrosion": RT_SC_CR_CORROSION_NOTE,
};

export const RT_SC_CR_SLUGS = Object.keys(RT_SC_CR_NOTES);
