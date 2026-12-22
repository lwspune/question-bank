import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_EY_EYE_NOTE } from "./eye";
import { RT_SC_EY_DEFECTS_NOTE } from "./defects";
import { RT_SC_EY_PRISM_NOTE } from "./prism";
import { RT_SC_EY_DISPERSION_NOTE } from "./dispersion";
import { RT_SC_EY_ATMOSPHERIC_NOTE } from "./atmospheric";
import { RT_SC_EY_SCATTERING_NOTE } from "./scattering";

export { RT_SC_EY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/the-human-eye-and-the-colourful-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-ey-` here and `rtsey-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_EY_NOTES: Record<string, SubtopicNote> = {
  "rts-ey-eye": RT_SC_EY_EYE_NOTE,
  "rts-ey-defects": RT_SC_EY_DEFECTS_NOTE,
  "rts-ey-prism": RT_SC_EY_PRISM_NOTE,
  "rts-ey-dispersion": RT_SC_EY_DISPERSION_NOTE,
  "rts-ey-atmospheric": RT_SC_EY_ATMOSPHERIC_NOTE,
  "rts-ey-scattering": RT_SC_EY_SCATTERING_NOTE,
};

export const RT_SC_EY_SLUGS = Object.keys(RT_SC_EY_NOTES);
