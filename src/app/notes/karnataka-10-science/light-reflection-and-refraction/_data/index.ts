import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_LR_MIRRORS_NOTE } from "./mirrors";
import { KT_SC_LR_MIRROR_NUMERICALS_NOTE } from "./mirror-numericals";
import { KT_SC_LR_REFRACTION_NOTE } from "./refraction";
import { KT_SC_LR_REFRACTIVE_INDEX_NOTE } from "./refractive-index";
import { KT_SC_LR_LENSES_NOTE } from "./lenses";
import { KT_SC_LR_LENS_NUMERICALS_NOTE } from "./lens-numericals";

export { KT_SC_LR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/light-reflection-and-refraction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-lr-` here and `ktslr-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_LR_NOTES: Record<string, SubtopicNote> = {
  "kts-lr-mirrors": KT_SC_LR_MIRRORS_NOTE,
  "kts-lr-mirror-numericals": KT_SC_LR_MIRROR_NUMERICALS_NOTE,
  "kts-lr-refraction": KT_SC_LR_REFRACTION_NOTE,
  "kts-lr-refractive-index": KT_SC_LR_REFRACTIVE_INDEX_NOTE,
  "kts-lr-lenses": KT_SC_LR_LENSES_NOTE,
  "kts-lr-lens-numericals": KT_SC_LR_LENS_NUMERICALS_NOTE,
};

export const KT_SC_LR_SLUGS = Object.keys(KT_SC_LR_NOTES);
