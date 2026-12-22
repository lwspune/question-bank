import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_EC_STRUCTURE_NOTE } from "./structure";
import { MP_BI_EC_PRODUCTIVITY_NOTE } from "./productivity";
import { MP_BI_EC_DECOMPOSITION_NOTE } from "./decomposition";
import { MP_BI_EC_ENERGY_NOTE } from "./energy";
import { MP_BI_EC_PYRAMIDS_NOTE } from "./pyramids";
import { MP_BI_EC_SUCCESSION_NOTE } from "./succession";

export { MP_BI_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/ecosystem/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-ec-` here and `mpbec-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_EC_NOTES: Record<string, SubtopicNote> = {
  "mpb-ec-structure": MP_BI_EC_STRUCTURE_NOTE,
  "mpb-ec-productivity": MP_BI_EC_PRODUCTIVITY_NOTE,
  "mpb-ec-decomposition": MP_BI_EC_DECOMPOSITION_NOTE,
  "mpb-ec-energy": MP_BI_EC_ENERGY_NOTE,
  "mpb-ec-pyramids": MP_BI_EC_PYRAMIDS_NOTE,
  "mpb-ec-succession": MP_BI_EC_SUCCESSION_NOTE,
};

export const MP_BI_EC_SLUGS = Object.keys(MP_BI_EC_NOTES);
