import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_MN_PHYSICAL_NOTE } from "./physical";
import { KT_SC_MN_CHEMICAL_NOTE } from "./chemical";
import { KT_SC_MN_IONIC_NOTE } from "./ionic";
import { KT_SC_MN_EXTRACTION_NOTE } from "./extraction";
import { KT_SC_MN_CORROSION_NOTE } from "./corrosion";

export { KT_SC_MN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/metals-and-non-metals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-mn-` here and `ktsmn-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_MN_NOTES: Record<string, SubtopicNote> = {
  "kts-mn-physical": KT_SC_MN_PHYSICAL_NOTE,
  "kts-mn-chemical": KT_SC_MN_CHEMICAL_NOTE,
  "kts-mn-ionic": KT_SC_MN_IONIC_NOTE,
  "kts-mn-extraction": KT_SC_MN_EXTRACTION_NOTE,
  "kts-mn-corrosion": KT_SC_MN_CORROSION_NOTE,
};

export const KT_SC_MN_SLUGS = Object.keys(KT_SC_MN_NOTES);
