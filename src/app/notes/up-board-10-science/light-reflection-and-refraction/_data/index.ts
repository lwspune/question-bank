import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_LR_MIRRORS_NOTE } from "./mirrors";
import { UT_SC_LR_MIRROR_FORMULA_NOTE } from "./mirror-formula";
import { UT_SC_LR_REFRACTION_NOTE } from "./refraction";
import { UT_SC_LR_REFRACTIVE_INDEX_NOTE } from "./refractive-index";
import { UT_SC_LR_LENSES_NOTE } from "./lenses";
import { UT_SC_LR_LENS_FORMULA_NOTE } from "./lens-formula";

export { UT_SC_LR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/light-reflection-and-refraction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `uts-lr-` here and `utslr-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_LR_NOTES: Record<string, SubtopicNote> = {
  "uts-lr-mirrors": UT_SC_LR_MIRRORS_NOTE,
  "uts-lr-mirror-formula": UT_SC_LR_MIRROR_FORMULA_NOTE,
  "uts-lr-refraction": UT_SC_LR_REFRACTION_NOTE,
  "uts-lr-refractive-index": UT_SC_LR_REFRACTIVE_INDEX_NOTE,
  "uts-lr-lenses": UT_SC_LR_LENSES_NOTE,
  "uts-lr-lens-formula": UT_SC_LR_LENS_FORMULA_NOTE,
};

export const UT_SC_LR_SLUGS = Object.keys(UT_SC_LR_NOTES);
