import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_MN_PHYSICAL_NOTE } from "./physical";
import { CT_SC_MN_CHEMICAL_NOTE } from "./chemical";
import { CT_SC_MN_REACTIVITY_NOTE } from "./reactivity";
import { CT_SC_MN_IONIC_NOTE } from "./ionic";
import { CT_SC_MN_EXTRACTION_NOTE } from "./extraction";
import { CT_SC_MN_CORROSION_NOTE } from "./corrosion";

export { CT_SC_MN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/metals-and-non-metals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-mn-` here and `ctsmn-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_MN_NOTES: Record<string, SubtopicNote> = {
  "cts-mn-physical": CT_SC_MN_PHYSICAL_NOTE,
  "cts-mn-chemical": CT_SC_MN_CHEMICAL_NOTE,
  "cts-mn-reactivity": CT_SC_MN_REACTIVITY_NOTE,
  "cts-mn-ionic": CT_SC_MN_IONIC_NOTE,
  "cts-mn-extraction": CT_SC_MN_EXTRACTION_NOTE,
  "cts-mn-corrosion": CT_SC_MN_CORROSION_NOTE,
};

export const CT_SC_MN_SLUGS = Object.keys(CT_SC_MN_NOTES);
