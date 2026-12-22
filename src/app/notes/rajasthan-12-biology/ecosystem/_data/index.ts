import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_EC_STRUCTURE_NOTE } from "./structure";
import { RJ_BI_EC_PRODUCTIVITY_NOTE } from "./productivity";
import { RJ_BI_EC_DECOMPOSITION_NOTE } from "./decomposition";
import { RJ_BI_EC_ENERGY_NOTE } from "./energy";
import { RJ_BI_EC_PYRAMIDS_NOTE } from "./pyramids";
import { RJ_BI_EC_SUCCESSION_NOTE } from "./succession";

export { RJ_BI_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/ecosystem/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-ec-` here and `rjbec-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_EC_NOTES: Record<string, SubtopicNote> = {
  "rjb-ec-structure": RJ_BI_EC_STRUCTURE_NOTE,
  "rjb-ec-productivity": RJ_BI_EC_PRODUCTIVITY_NOTE,
  "rjb-ec-decomposition": RJ_BI_EC_DECOMPOSITION_NOTE,
  "rjb-ec-energy": RJ_BI_EC_ENERGY_NOTE,
  "rjb-ec-pyramids": RJ_BI_EC_PYRAMIDS_NOTE,
  "rjb-ec-succession": RJ_BI_EC_SUCCESSION_NOTE,
};

export const RJ_BI_EC_SLUGS = Object.keys(RJ_BI_EC_NOTES);
