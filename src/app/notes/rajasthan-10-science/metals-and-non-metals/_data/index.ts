import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_MN_PHYSICAL_NOTE } from "./physical";
import { RT_SC_MN_CHEMICAL_NOTE } from "./chemical";
import { RT_SC_MN_REACTIVITY_NOTE } from "./reactivity";
import { RT_SC_MN_EXTRACTION_NOTE } from "./extraction";
import { RT_SC_MN_CORROSION_NOTE } from "./corrosion";

export { RT_SC_MN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/metals-and-non-metals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-mn-` here and `rtsmn-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_MN_NOTES: Record<string, SubtopicNote> = {
  "rts-mn-physical": RT_SC_MN_PHYSICAL_NOTE,
  "rts-mn-chemical": RT_SC_MN_CHEMICAL_NOTE,
  "rts-mn-reactivity": RT_SC_MN_REACTIVITY_NOTE,
  "rts-mn-extraction": RT_SC_MN_EXTRACTION_NOTE,
  "rts-mn-corrosion": RT_SC_MN_CORROSION_NOTE,
};

export const RT_SC_MN_SLUGS = Object.keys(RT_SC_MN_NOTES);
