import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_CC_COVALENT_NOTE } from "./covalent";
import { UT_SC_CC_SATURATED_NOTE } from "./saturated";
import { UT_SC_CC_HOMOLOGOUS_NOTE } from "./homologous";
import { UT_SC_CC_PROPERTIES_NOTE } from "./properties";
import { UT_SC_CC_ETHANOL_NOTE } from "./ethanol";
import { UT_SC_CC_SOAPS_NOTE } from "./soaps";

export { UT_SC_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/carbon-and-its-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-cc-` here and `utscc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_CC_NOTES: Record<string, SubtopicNote> = {
  "uts-cc-covalent": UT_SC_CC_COVALENT_NOTE,
  "uts-cc-saturated": UT_SC_CC_SATURATED_NOTE,
  "uts-cc-homologous": UT_SC_CC_HOMOLOGOUS_NOTE,
  "uts-cc-properties": UT_SC_CC_PROPERTIES_NOTE,
  "uts-cc-ethanol": UT_SC_CC_ETHANOL_NOTE,
  "uts-cc-soaps": UT_SC_CC_SOAPS_NOTE,
};

export const UT_SC_CC_SLUGS = Object.keys(UT_SC_CC_NOTES);
