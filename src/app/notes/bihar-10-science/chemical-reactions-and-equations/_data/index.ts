import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_CR_EQUATIONS_NOTE } from "./equations";
import { BT_SC_CR_COMBINATION_NOTE } from "./combination";
import { BT_SC_CR_DISPLACEMENT_NOTE } from "./displacement";
import { BT_SC_CR_REDOX_NOTE } from "./redox";
import { BT_SC_CR_CORROSION_NOTE } from "./corrosion";

export { BT_SC_CR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/chemical-reactions-and-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-cr-` here and `btscr-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_CR_NOTES: Record<string, SubtopicNote> = {
  "bts-cr-equations": BT_SC_CR_EQUATIONS_NOTE,
  "bts-cr-combination": BT_SC_CR_COMBINATION_NOTE,
  "bts-cr-displacement": BT_SC_CR_DISPLACEMENT_NOTE,
  "bts-cr-redox": BT_SC_CR_REDOX_NOTE,
  "bts-cr-corrosion": BT_SC_CR_CORROSION_NOTE,
};

export const BT_SC_CR_SLUGS = Object.keys(BT_SC_CR_NOTES);
