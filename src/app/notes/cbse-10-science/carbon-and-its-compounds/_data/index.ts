import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_CC_COVALENT_NOTE } from "./covalent";
import { CT_SC_CC_SATURATED_NOTE } from "./saturated";
import { CT_SC_CC_HOMOLOGOUS_NOTE } from "./homologous";
import { CT_SC_CC_PROPERTIES_NOTE } from "./properties";
import { CT_SC_CC_ETHANOL_NOTE } from "./ethanol";
import { CT_SC_CC_SOAPS_NOTE } from "./soaps";

export { CT_SC_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/carbon-and-its-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-cc-` here and `ctscc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_CC_NOTES: Record<string, SubtopicNote> = {
  "cts-cc-covalent": CT_SC_CC_COVALENT_NOTE,
  "cts-cc-saturated": CT_SC_CC_SATURATED_NOTE,
  "cts-cc-homologous": CT_SC_CC_HOMOLOGOUS_NOTE,
  "cts-cc-properties": CT_SC_CC_PROPERTIES_NOTE,
  "cts-cc-ethanol": CT_SC_CC_ETHANOL_NOTE,
  "cts-cc-soaps": CT_SC_CC_SOAPS_NOTE,
};

export const CT_SC_CC_SLUGS = Object.keys(CT_SC_CC_NOTES);
