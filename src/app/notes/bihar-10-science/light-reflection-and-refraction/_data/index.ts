import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_LR_REFLECTION_NOTE } from "./reflection";
import { BT_SC_LR_SPHERICAL_MIRRORS_NOTE } from "./spherical-mirrors";
import { BT_SC_LR_MIRROR_FORMULA_NOTE } from "./mirror-formula";
import { BT_SC_LR_REFRACTION_NOTE } from "./refraction";
import { BT_SC_LR_REFRACTIVE_INDEX_NOTE } from "./refractive-index";
import { BT_SC_LR_SPHERICAL_LENSES_NOTE } from "./spherical-lenses";
import { BT_SC_LR_LENS_POWER_NOTE } from "./lens-power";

export { BT_SC_LR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/light-reflection-and-refraction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-lr-` here and `btslr-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_LR_NOTES: Record<string, SubtopicNote> = {
  "bts-lr-reflection": BT_SC_LR_REFLECTION_NOTE,
  "bts-lr-spherical-mirrors": BT_SC_LR_SPHERICAL_MIRRORS_NOTE,
  "bts-lr-mirror-formula": BT_SC_LR_MIRROR_FORMULA_NOTE,
  "bts-lr-refraction": BT_SC_LR_REFRACTION_NOTE,
  "bts-lr-refractive-index": BT_SC_LR_REFRACTIVE_INDEX_NOTE,
  "bts-lr-spherical-lenses": BT_SC_LR_SPHERICAL_LENSES_NOTE,
  "bts-lr-lens-power": BT_SC_LR_LENS_POWER_NOTE,
};

export const BT_SC_LR_SLUGS = Object.keys(BT_SC_LR_NOTES);
