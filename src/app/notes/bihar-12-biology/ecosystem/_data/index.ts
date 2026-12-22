import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_EC_STRUCTURE_NOTE } from "./structure";
import { BH_BI_EC_PRODUCTIVITY_NOTE } from "./productivity";
import { BH_BI_EC_DECOMPOSITION_NOTE } from "./decomposition";
import { BH_BI_EC_ENERGY_NOTE } from "./energy";
import { BH_BI_EC_SUCCESSION_NOTE } from "./succession";

export { BH_BI_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/ecosystem/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-ec-` here and `bhbec-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_EC_NOTES: Record<string, SubtopicNote> = {
  "bhb-ec-structure": BH_BI_EC_STRUCTURE_NOTE,
  "bhb-ec-productivity": BH_BI_EC_PRODUCTIVITY_NOTE,
  "bhb-ec-decomposition": BH_BI_EC_DECOMPOSITION_NOTE,
  "bhb-ec-energy": BH_BI_EC_ENERGY_NOTE,
  "bhb-ec-succession": BH_BI_EC_SUCCESSION_NOTE,
};

export const BH_BI_EC_SLUGS = Object.keys(BH_BI_EC_NOTES);
