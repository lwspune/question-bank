import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_CC_COVALENT_NOTE } from "./covalent";
import { MT_SC_CC_SATURATED_NOTE } from "./saturated";
import { MT_SC_CC_HOMOLOGOUS_NOTE } from "./homologous";
import { MT_SC_CC_PROPERTIES_NOTE } from "./properties";
import { MT_SC_CC_ETHANOL_NOTE } from "./ethanol";
import { MT_SC_CC_SOAPS_NOTE } from "./soaps";

export { MT_SC_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/carbon-and-its-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-cc-` here and `mtscc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_CC_NOTES: Record<string, SubtopicNote> = {
  "mts-cc-covalent": MT_SC_CC_COVALENT_NOTE,
  "mts-cc-saturated": MT_SC_CC_SATURATED_NOTE,
  "mts-cc-homologous": MT_SC_CC_HOMOLOGOUS_NOTE,
  "mts-cc-properties": MT_SC_CC_PROPERTIES_NOTE,
  "mts-cc-ethanol": MT_SC_CC_ETHANOL_NOTE,
  "mts-cc-soaps": MT_SC_CC_SOAPS_NOTE,
};

export const MT_SC_CC_SLUGS = Object.keys(MT_SC_CC_NOTES);
