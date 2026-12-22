import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_LR_REFLECTION_NOTE } from "./reflection";
import { RT_SC_LR_MIRRORS_NOTE } from "./mirrors";
import { RT_SC_LR_MIRROR_FORMULA_NOTE } from "./mirror-formula";
import { RT_SC_LR_REFRACTIVE_INDEX_NOTE } from "./refractive-index";
import { RT_SC_LR_LENSES_NOTE } from "./lenses";
import { RT_SC_LR_LENS_FORMULA_NOTE } from "./lens-formula";

export { RT_SC_LR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/light-reflection-and-refraction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-lr-` here and `rtslr-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_LR_NOTES: Record<string, SubtopicNote> = {
  "rts-lr-reflection": RT_SC_LR_REFLECTION_NOTE,
  "rts-lr-mirrors": RT_SC_LR_MIRRORS_NOTE,
  "rts-lr-mirror-formula": RT_SC_LR_MIRROR_FORMULA_NOTE,
  "rts-lr-refractive-index": RT_SC_LR_REFRACTIVE_INDEX_NOTE,
  "rts-lr-lenses": RT_SC_LR_LENSES_NOTE,
  "rts-lr-lens-formula": RT_SC_LR_LENS_FORMULA_NOTE,
};

export const RT_SC_LR_SLUGS = Object.keys(RT_SC_LR_NOTES);
