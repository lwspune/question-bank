import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_LR_REFLECTION_NOTE } from "./reflection";
import { MT_SC_LR_MIRRORS_NOTE } from "./mirrors";
import { MT_SC_LR_MIRROR_FORMULA_NOTE } from "./mirror-formula";
import { MT_SC_LR_REFRACTION_NOTE } from "./refraction";
import { MT_SC_LR_REFRACTIVE_INDEX_NOTE } from "./refractive-index";
import { MT_SC_LR_LENSES_NOTE } from "./lenses";
import { MT_SC_LR_LENS_FORMULA_NOTE } from "./lens-formula";

export { MT_SC_LR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/light-reflection-and-refraction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-lr-` here and `mtslr-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_LR_NOTES: Record<string, SubtopicNote> = {
  "mts-lr-reflection": MT_SC_LR_REFLECTION_NOTE,
  "mts-lr-mirrors": MT_SC_LR_MIRRORS_NOTE,
  "mts-lr-mirror-formula": MT_SC_LR_MIRROR_FORMULA_NOTE,
  "mts-lr-refraction": MT_SC_LR_REFRACTION_NOTE,
  "mts-lr-refractive-index": MT_SC_LR_REFRACTIVE_INDEX_NOTE,
  "mts-lr-lenses": MT_SC_LR_LENSES_NOTE,
  "mts-lr-lens-formula": MT_SC_LR_LENS_FORMULA_NOTE,
};

export const MT_SC_LR_SLUGS = Object.keys(MT_SC_LR_NOTES);
