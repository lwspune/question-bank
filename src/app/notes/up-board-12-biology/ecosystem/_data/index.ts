import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_EC_STRUCTURE_NOTE } from "./structure";
import { UP_BI_EC_PRODUCTIVITY_NOTE } from "./productivity";
import { UP_BI_EC_DECOMPOSITION_NOTE } from "./decomposition";
import { UP_BI_EC_ENERGY_NOTE } from "./energy";
import { UP_BI_EC_PYRAMIDS_NOTE } from "./pyramids";
import { UP_BI_EC_SUCCESSION_NOTE } from "./succession";

export { UP_BI_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/ecosystem/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-ec-` here and `upbec-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_EC_NOTES: Record<string, SubtopicNote> = {
  "upb-ec-structure": UP_BI_EC_STRUCTURE_NOTE,
  "upb-ec-productivity": UP_BI_EC_PRODUCTIVITY_NOTE,
  "upb-ec-decomposition": UP_BI_EC_DECOMPOSITION_NOTE,
  "upb-ec-energy": UP_BI_EC_ENERGY_NOTE,
  "upb-ec-pyramids": UP_BI_EC_PYRAMIDS_NOTE,
  "upb-ec-succession": UP_BI_EC_SUCCESSION_NOTE,
};

export const UP_BI_EC_SLUGS = Object.keys(UP_BI_EC_NOTES);
