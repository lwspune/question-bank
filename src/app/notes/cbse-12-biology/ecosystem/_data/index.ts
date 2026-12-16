import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_EC_STRUCTURE_NOTE } from "./structure";
import { CB_BI_EC_PRODUCTIVITY_NOTE } from "./productivity";
import { CB_BI_EC_DECOMPOSITION_NOTE } from "./decomposition";
import { CB_BI_EC_ENERGY_NOTE } from "./energy";
import { CB_BI_EC_PYRAMIDS_NOTE } from "./pyramids";

export { CB_BI_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/ecosystem/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-ec-` here and `cbbec-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_EC_NOTES: Record<string, SubtopicNote> = {
  "cbb-ec-structure": CB_BI_EC_STRUCTURE_NOTE,
  "cbb-ec-productivity": CB_BI_EC_PRODUCTIVITY_NOTE,
  "cbb-ec-decomposition": CB_BI_EC_DECOMPOSITION_NOTE,
  "cbb-ec-energy": CB_BI_EC_ENERGY_NOTE,
  "cbb-ec-pyramids": CB_BI_EC_PYRAMIDS_NOTE,
};

export const CB_BI_EC_SLUGS = Object.keys(CB_BI_EC_NOTES);
