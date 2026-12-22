import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_EY_ACCOMMODATION_NOTE } from "./accommodation";
import { KT_SC_EY_DEFECTS_NOTE } from "./defects";
import { KT_SC_EY_DISPERSION_NOTE } from "./dispersion";
import { KT_SC_EY_REFRACTION_NOTE } from "./refraction";
import { KT_SC_EY_SCATTERING_NOTE } from "./scattering";

export { KT_SC_EY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/the-human-eye-and-the-colourful-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-ey-` here and `ktsey-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_EY_NOTES: Record<string, SubtopicNote> = {
  "kts-ey-accommodation": KT_SC_EY_ACCOMMODATION_NOTE,
  "kts-ey-defects": KT_SC_EY_DEFECTS_NOTE,
  "kts-ey-dispersion": KT_SC_EY_DISPERSION_NOTE,
  "kts-ey-refraction": KT_SC_EY_REFRACTION_NOTE,
  "kts-ey-scattering": KT_SC_EY_SCATTERING_NOTE,
};

export const KT_SC_EY_SLUGS = Object.keys(KT_SC_EY_NOTES);
