import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_MN_PHYSICAL_NOTE } from "./physical";
import { UT_SC_MN_CHEMICAL_NOTE } from "./chemical";
import { UT_SC_MN_REACTIVITY_NOTE } from "./reactivity";
import { UT_SC_MN_IONIC_NOTE } from "./ionic";
import { UT_SC_MN_EXTRACTION_NOTE } from "./extraction";
import { UT_SC_MN_CORROSION_NOTE } from "./corrosion";

export { UT_SC_MN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/metals-and-non-metals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `uts-mn-` here and `utsmn-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_MN_NOTES: Record<string, SubtopicNote> = {
  "uts-mn-physical": UT_SC_MN_PHYSICAL_NOTE,
  "uts-mn-chemical": UT_SC_MN_CHEMICAL_NOTE,
  "uts-mn-reactivity": UT_SC_MN_REACTIVITY_NOTE,
  "uts-mn-ionic": UT_SC_MN_IONIC_NOTE,
  "uts-mn-extraction": UT_SC_MN_EXTRACTION_NOTE,
  "uts-mn-corrosion": UT_SC_MN_CORROSION_NOTE,
};

export const UT_SC_MN_SLUGS = Object.keys(UT_SC_MN_NOTES);
