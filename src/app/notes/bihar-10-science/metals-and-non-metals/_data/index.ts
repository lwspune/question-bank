import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_MN_PHYSICAL_NOTE } from "./physical";
import { BT_SC_MN_CHEMICAL_NOTE } from "./chemical";
import { BT_SC_MN_REACTIVITY_NOTE } from "./reactivity";
import { BT_SC_MN_IONIC_NOTE } from "./ionic";
import { BT_SC_MN_EXTRACTION_NOTE } from "./extraction";
import { BT_SC_MN_CORROSION_NOTE } from "./corrosion";

export { BT_SC_MN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/metals-and-non-metals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-mn-` here and `btsmn-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_MN_NOTES: Record<string, SubtopicNote> = {
  "bts-mn-physical": BT_SC_MN_PHYSICAL_NOTE,
  "bts-mn-chemical": BT_SC_MN_CHEMICAL_NOTE,
  "bts-mn-reactivity": BT_SC_MN_REACTIVITY_NOTE,
  "bts-mn-ionic": BT_SC_MN_IONIC_NOTE,
  "bts-mn-extraction": BT_SC_MN_EXTRACTION_NOTE,
  "bts-mn-corrosion": BT_SC_MN_CORROSION_NOTE,
};

export const BT_SC_MN_SLUGS = Object.keys(BT_SC_MN_NOTES);
