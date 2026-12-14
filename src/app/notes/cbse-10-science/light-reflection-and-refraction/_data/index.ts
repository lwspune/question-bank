import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_LR_REFLECTION_NOTE } from "./reflection";
import { CT_SC_LR_MIRRORS_NOTE } from "./mirrors";
import { CT_SC_LR_MIRROR_FORMULA_NOTE } from "./mirror-formula";
import { CT_SC_LR_REFRACTION_NOTE } from "./refraction";
import { CT_SC_LR_REFRACTIVE_INDEX_NOTE } from "./refractive-index";
import { CT_SC_LR_LENSES_NOTE } from "./lenses";
import { CT_SC_LR_LENS_FORMULA_NOTE } from "./lens-formula";

export { CT_SC_LR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/light-reflection-and-refraction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-lr-` here and `ctslr-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_LR_NOTES: Record<string, SubtopicNote> = {
  "cts-lr-reflection": CT_SC_LR_REFLECTION_NOTE,
  "cts-lr-mirrors": CT_SC_LR_MIRRORS_NOTE,
  "cts-lr-mirror-formula": CT_SC_LR_MIRROR_FORMULA_NOTE,
  "cts-lr-refraction": CT_SC_LR_REFRACTION_NOTE,
  "cts-lr-refractive-index": CT_SC_LR_REFRACTIVE_INDEX_NOTE,
  "cts-lr-lenses": CT_SC_LR_LENSES_NOTE,
  "cts-lr-lens-formula": CT_SC_LR_LENS_FORMULA_NOTE,
};

export const CT_SC_LR_SLUGS = Object.keys(CT_SC_LR_NOTES);
