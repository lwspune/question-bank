import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_CC_COVALENT_NOTE } from "./covalent";
import { RT_SC_CC_SATURATED_NOTE } from "./saturated";
import { RT_SC_CC_HOMOLOGOUS_NOTE } from "./homologous";
import { RT_SC_CC_ETHANOL_NOTE } from "./ethanol";
import { RT_SC_CC_SOAPS_NOTE } from "./soaps";

export { RT_SC_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/carbon-and-its-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-cc-` here and `rtscc-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_CC_NOTES: Record<string, SubtopicNote> = {
  "rts-cc-covalent": RT_SC_CC_COVALENT_NOTE,
  "rts-cc-saturated": RT_SC_CC_SATURATED_NOTE,
  "rts-cc-homologous": RT_SC_CC_HOMOLOGOUS_NOTE,
  "rts-cc-ethanol": RT_SC_CC_ETHANOL_NOTE,
  "rts-cc-soaps": RT_SC_CC_SOAPS_NOTE,
};

export const RT_SC_CC_SLUGS = Object.keys(RT_SC_CC_NOTES);
