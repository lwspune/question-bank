import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_CC_COVALENT_NOTE } from "./covalent";
import { BT_SC_CC_SATURATED_NOTE } from "./saturated";
import { BT_SC_CC_HOMOLOGOUS_NOTE } from "./homologous";
import { BT_SC_CC_ETHANOL_NOTE } from "./ethanol";
import { BT_SC_CC_SOAPS_NOTE } from "./soaps";

export { BT_SC_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/carbon-and-its-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-cc-` here and `btscc-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_CC_NOTES: Record<string, SubtopicNote> = {
  "bts-cc-covalent": BT_SC_CC_COVALENT_NOTE,
  "bts-cc-saturated": BT_SC_CC_SATURATED_NOTE,
  "bts-cc-homologous": BT_SC_CC_HOMOLOGOUS_NOTE,
  "bts-cc-ethanol": BT_SC_CC_ETHANOL_NOTE,
  "bts-cc-soaps": BT_SC_CC_SOAPS_NOTE,
};

export const BT_SC_CC_SLUGS = Object.keys(BT_SC_CC_NOTES);
