import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_MN_PHYSICAL_NOTE } from "./physical";
import { MT_SC_MN_CHEMICAL_NOTE } from "./chemical";
import { MT_SC_MN_IONIC_NOTE } from "./ionic";
import { MT_SC_MN_EXTRACTION_NOTE } from "./extraction";
import { MT_SC_MN_CORROSION_NOTE } from "./corrosion";

export { MT_SC_MN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/metals-and-non-metals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-mn-` here and `mtsmn-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_MN_NOTES: Record<string, SubtopicNote> = {
  "mts-mn-physical": MT_SC_MN_PHYSICAL_NOTE,
  "mts-mn-chemical": MT_SC_MN_CHEMICAL_NOTE,
  "mts-mn-ionic": MT_SC_MN_IONIC_NOTE,
  "mts-mn-extraction": MT_SC_MN_EXTRACTION_NOTE,
  "mts-mn-corrosion": MT_SC_MN_CORROSION_NOTE,
};

export const MT_SC_MN_SLUGS = Object.keys(MT_SC_MN_NOTES);
